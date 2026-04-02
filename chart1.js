var ctx = document.getElementById('lineChart').getContext('2d');
var myChart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'],
        datasets: [{
            label: 'Earnings',
            data: [2500, 360, 2800, 9000, 4300, 6760, 5000, 4870, 5200, 550, 6090, 6500],
            backgroundColor: [
                '#00ff22'
            ],
            borderColor: [
                '#ff0404'
            ],
            borderWidth: 1
        }]
    },
    options: {
    responsive: true,
    }
});