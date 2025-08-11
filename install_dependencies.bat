@echo off
echo Installing Python dependencies for Zerelle AI Service...
echo.

echo Installing core dependencies...
pip install numpy>=1.21.0
pip install Pillow>=9.0.0
pip install opencv-python>=4.5.0

echo.
echo Installing machine learning dependencies...
pip install scikit-learn>=1.0.0

echo.
echo Installing optional Azure dependencies...
pip install azure-cognitiveservices-vision-computervision>=0.9.0
pip install msrest>=0.6.0

echo.
echo Installing web framework dependencies...
pip install flask>=2.0.0
pip install flask-cors>=3.0.0

echo.
echo Installation complete!
echo You can now run the AI service without import errors.
pause