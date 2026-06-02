@echo off
set "PATH=C:\Program Files\nodejs;C:\Users\LENOVO\AppData\Roaming\npm;%PATH%"
cd /d C:\Users\LENOVO\Desktop\Axiondev
echo Node: > install.log
node --version >> install.log 2>&1
echo pnpm: >> install.log
pnpm --version >> install.log 2>&1
echo === pnpm install === >> install.log
pnpm install >> install.log 2>&1
echo Exit: %ERRORLEVEL% >> install.log
