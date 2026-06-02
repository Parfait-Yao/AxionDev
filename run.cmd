@echo off
setlocal enableextensions
set "PATH=C:\Program Files\nodejs;C:\Users\LENOVO\AppData\Roaming\npm;%PATH%"
cd /d C:\Users\LENOVO\Desktop\Axiondev
node --version > install.log 2>&1
pnpm --version >> install.log 2>&1
pnpm install >> install.log 2>&1
echo ExitCode:%ERRORLEVEL% >> install.log
