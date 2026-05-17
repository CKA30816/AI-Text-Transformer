var mysql = require("mysql");

var connection = mysql.createConnection({

    host: "sql7.freesqldatabase.com",// Give your host name

    user: "sql7822921",// Give your username

    password: "LfwPI7is6J",// Give your password

    database: "sql7822921"// Give your DB name

});

connection.connect((err) => {

    if (err) throw err

    console.log("connected");

    var sql = "CREATE TABLE Student(Student_ID INT, Student_FirstName VARCHAR(255), Student_LastName VARCHAR(255), Student_City VARCHAR(255))";

    connection.query(sql, function (err, result) {

        if (err) throw err;

        console.log("Table created in DB");

    });

});