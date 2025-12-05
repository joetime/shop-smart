import os
from datetime import datetime, timedelta
from typing import Optional
from jose import JWTError, jwt
from passlib.context import CryptContext
from fastapi import HTTPException, status, Depends
from fastapi.security import OAuth2PasswordBearer

from ..models.user import User, TokenData


# Configuration
SECRET_KEY = os.getenv("SECRET_KEY", "grocery-scanner-secret-key-change-in-production")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 60 * 24 * 7  # 7 days

# Password hashing
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# OAuth2 scheme
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="api/auth/login", auto_error=False)

# In-memory user storage (for demo purposes - use a database in production)
users_db: dict = {}


def verify_password(plain_password: str, hashed_password: str) -> bool:
    """Verify a password against its hash."""
    return pwd_context.verify(plain_password, hashed_password)


def get_password_hash(password: str) -> str:
    """Hash a password."""
    return pwd_context.hash(password)


def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> str:
    """Create a JWT access token."""
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt


def decode_token(token: str) -> Optional[TokenData]:
    """Decode and verify a JWT token."""
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        username: str = payload.get("sub")
        if username is None:
            return None
        return TokenData(username=username)
    except JWTError:
        return None


async def get_current_user(token: Optional[str] = Depends(oauth2_scheme)) -> Optional[User]:
    """Get the current user from the token (optional authentication)."""
    if token is None:
        return None
    
    token_data = decode_token(token)
    if token_data is None or token_data.username is None:
        return None
    
    user_data = users_db.get(token_data.username)
    if user_data is None:
        return None
    
    return User(id=user_data["id"], username=user_data["username"])


async def get_required_user(token: str = Depends(oauth2_scheme)) -> User:
    """Get the current user, raising an error if not authenticated."""
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    
    if token is None:
        raise credentials_exception
    
    token_data = decode_token(token)
    if token_data is None or token_data.username is None:
        raise credentials_exception
    
    user_data = users_db.get(token_data.username)
    if user_data is None:
        raise credentials_exception
    
    return User(id=user_data["id"], username=user_data["username"])


def create_user(username: str, password: str) -> User:
    """Create a new user."""
    if username in users_db:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Username already registered"
        )
    
    import uuid
    user_id = str(uuid.uuid4())
    hashed_password = get_password_hash(password)
    
    users_db[username] = {
        "id": user_id,
        "username": username,
        "hashed_password": hashed_password
    }
    
    return User(id=user_id, username=username)


def authenticate_user(username: str, password: str) -> Optional[User]:
    """Authenticate a user by username and password."""
    user_data = users_db.get(username)
    if user_data is None:
        return None
    if not verify_password(password, user_data["hashed_password"]):
        return None
    return User(id=user_data["id"], username=user_data["username"])
