var mysql = require("mysql");

var connection = mysql.createConnection({

    host: "sql7.freesqldatabase.com",// Give your host name

    user: "sql7822921",// Give your username

    password: "LfwPI7is6J",// Give your password

    database: "sql7822921"// Give your DB name

});

connection.connect((err) => {

    if (err) throw err;

    console.log("connected");

    // Insert records into table which is already created in your database

    var sql = "INSERT INTO Student(Student_ID, Student_FirstName, Student_LastName, Student_City)VALUES(1, 'Riya', 'Kumar', 'Bangalore')";

    connection.query(sql, function (err, result) {

        if (err) throw err;

        console.log("Data inserted in DB");

    });

});