import win32print
import win32api
import time
import os

#GHOSTSCRIPT_PATH = "C:\\path\\to\\GHOSTSCRIPT\\bin\\gswin32.exe"
GHOSTSCRIPT_PATH = "C:\\Program Files (x86)\\GHOSTSCRIPT\\bin\\gswin32.exe" 
#GSPRINT_PATH = "C:\\path\\to\\GSPRINT\\gsprint.exe"
GSPRINT_PATH = "C:\\Program Files (x86)\\GSPRINT\\gsprint.exe"



# YOU CAN PUT HERE THE NAME OF YOUR SPECIFIC PRINTER INSTEAD OF DEFAULT
currentprinter = win32print.GetDefaultPrinter()

win32api.ShellExecute(0, 'open', GSPRINT_PATH, '-ghostscript "'+GHOSTSCRIPT_PATH+'" -printer "'+currentprinter+'" "ejemplo.pdf"', '.', 0)

time.sleep( 7 )

os.remove("ejemplo.pdf")


