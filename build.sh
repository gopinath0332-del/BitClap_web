#build js files 
echo Installing dependencies
echo =======================
npm install --prefix src/main/app

echo Building web files
echo ==================
npm run build --prefix src/main/app/
echo Web files builded.


echo Building war file
echo ==================
mvn clean install
echo War file created !!!

echo Opening Target folder
open target/
