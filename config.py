import os
from datetime import timedelta

# 获取项目根目录绝对路径
BASE_DIR = os.path.abspath(os.path.dirname(__file__))

class Config:
    SECRET_KEY = 'yuan_kong_zhi_chuang_secret_2026'
    # 使用绝对路径，避免相对路径在 PyCharm 中出问题
    SQLALCHEMY_DATABASE_URI = f'sqlite:///{os.path.join(BASE_DIR, "instance", "database.db")}'
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    PERMANENT_SESSION_LIFETIME = timedelta(days=7)
    UPLOAD_FOLDER = os.path.join(BASE_DIR, 'static', 'uploads')