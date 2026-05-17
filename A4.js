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

    // enter the table name which is already existing

    var sql = "UPDATE Student SET Student_City='Mumbai' WHERE Student_ID = 102";

    connection.query(sql, function (err, result) {

        if (err) throw err;

        console.log("Data Updated in Table");

    });

});