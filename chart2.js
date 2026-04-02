var ctx2 = document.getElementById('doughnut').getContext('2d');
var myChart2 = new Chart(ctx2, {
    type: 'doughnut',
    data: {
        labels: ['Academics', 'Non-Academics','Administration', 'Other'],
        datasets: [{
            label: 'Employees',
            data: [25, 15, 10, 5],
            backgroundColor: [
                'rgb(3, 134, 9)',
                'rgb(1, 176, 239)',
                'rgb(255, 234, 8)',
                'rgb(134, 4, 255)'
            ],
            borderColor: [
                'rgb(3, 134, 9)',
                'rgb(1, 176, 239)',
                'rgb(255, 234, 8)',
                'rgb(134, 4, 255)'
            ],
            borderWidth: 1
        }]
    },
    options: {
       responsive: true,
    }
});