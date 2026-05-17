var mysql = require('mysql');

var connection = mysql.createConnection({

    host: "sql7.freesqldatabase.com",
    user: "sql7822921",
    password: "LfwPI7is6J",
    database: "sql7822921"

});

connection.connect((err) => {

    if (err) throw err;

    console.log("connected");

    var sql = "DELETE FROM Student WHERE Student_ID = 101";

    connection.query(sql, function (err, result) {

        if (err) throw err;

        console.log("Data Deleted From Table DB");

    });

});