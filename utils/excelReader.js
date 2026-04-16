const xlsx = require('xlsx');
const path = require('path');

function getTestData() {
    const filePath = path.resolve(__dirname, '../testdata.xlsx');

    const workbook = xlsx.readFile(filePath);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const data = xlsx.utils.sheet_to_json(sheet);

    const testMap = {};

    data.forEach(row => {
        testMap[row.TestName] = {
            run: row.Run?.toLowerCase() === 'yes',
            username: row.Username,
            password: row.Password,
            name: row.Name,
            country: row.Country,
            gender: row.Gender,
            filePath: row.FilePath,
            counterClicks: row.CounterClicks || 0
        };
    });

    return testMap;
}

module.exports = { getTestData };