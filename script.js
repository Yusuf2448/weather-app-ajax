$(document).ready(function () {

    $("#getWeather").click(function () {

        var city = $("#city").val();

        if (city === "") {
            alert("Please enter a city name");
            return;
        }

        var apiKey = "1b327dcb683ffed17a881963d01b4f04";
        var url = "https://api.openweathermap.org/data/2.5/weather?q="
                  + city +
                  "&appid=" + apiKey +
                  "&units=metric";

        // AJAX Request
        $.ajax({
            url: url,
            method: "GET",
            success: function (data) {

                var temperature = data.main.temp;
                var humidity = data.main.humidity;
                var condition = data.weather[0].description;

                $("#weatherResult").html(
                    "<h3>Weather in " + city + "</h3>" +
                    "<p><strong>Temperature:</strong> " + temperature + " °C</p>" +
                    "<p><strong>Humidity:</strong> " + humidity + "%</p>" +
                    "<p><strong>Condition:</strong> " + condition + "</p>"
                );

                $("#weatherResult").addClass("show");
            },
            error: function () {
                alert("City not found!");
            }
        });

    });

});