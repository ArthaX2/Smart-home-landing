from setuptools import setup, find_packages

with open("README.md", "r", encoding="utf-8") as fh:
    long_description = fh.read()

with open("requirements.txt", "r", encoding="utf-8") as fh:
    requirements = [line.strip() for line in fh if line.strip() and not line.startswith("#")]

setup(
    name="smart-home-temperature-api",
    version="1.0.0",
    author="Smart Home Team",
    author_email="contact@smarthome.com",
    description="A FastAPI-based backend service for managing temperature readings in a smart home system",
    long_description=long_description,
    long_description_content_type="text/markdown",
    url="https://github.com/smarthome/temperature-api",
    packages=find_packages(),
    classifiers=[
        "Development Status :: 4 - Beta",
        "Intended Audience :: Developers",
        "License :: OSI Approved :: MIT License",
        "Operating System :: OS Independent",
        "Programming Language :: Python :: 3",
        "Programming Language :: Python :: 3.8",
        "Programming Language :: Python :: 3.9",
        "Programming Language :: Python :: 3.10",
        "Programming Language :: Python :: 3.11",
        "Topic :: Internet :: WWW/HTTP :: HTTP Servers",
        "Topic :: Software Development :: Libraries :: Python Modules",
    ],
    python_requires=">=3.8",
    install_requires=requirements,
    extras_require={
        "dev": [
            "pytest>=6.0",
            "pytest-asyncio>=0.18.0",
            "black>=21.0",
            "flake8>=3.8",
            "mypy>=0.800",
        ],
    },
    entry_points={
        "console_scripts": [
            "temperature-api=main:app",
        ],
    },
    include_package_data=True,
    package_data={
        "": ["*.md", "*.txt", "*.db"],
    },
    keywords="fastapi, temperature, smart-home, api, rest",
    project_urls={
        "Bug Reports": "https://github.com/smarthome/temperature-api/issues",
        "Source": "https://github.com/smarthome/temperature-api",
        "Documentation": "https://github.com/smarthome/temperature-api#readme",
    },
)
