
// let btn_req = document.querySelector('.btn_req');
// let API = 'https://jsonplaceholder.typicode.com/users';
// let tbody = document.querySelector('tbody');

// btn_req.addEventListener('click', () => {
//     console.log('Zapros ketmoqda...');

//     tbody.innerHTML = ""; 

//     fetch(API)
//         .then(response => response.json())
//         .then(data => {
//             data.forEach(user => {
//                 let tr = document.createElement('tr');

//                 tr.innerHTML = `
//                     <td>${user.id}</td>
//                     <td>${user.name}</td>
//                     <td>${user.username}</td>
//                     <td>${user.email}</td>
//                     <td>${user.address.suite}</td>
//                     <td>${user.address.street}</td>
//                     <td>${user.address.city}</td>
//                        <td style="text-align:center">
//                         <img src="https://flagcdn.com/w40/${randomFlag}.png" width="30" alt="flag">
//                     </td>
            
//                 `;

//                 tbody.appendChild(tr);
//             });
//         })
       
// });



let btn_req = document.querySelector('.btn_req');
let API = 'https://jsonplaceholder.typicode.com/users';
let tbody = document.querySelector('tbody');

btn_req.addEventListener('click', () => {
    console.log('Zapros ketmoqda...');

    // Tugma bosilganda jadvalni tozalash
    tbody.innerHTML = ""; 

    fetch(API)
        .then(response => response.json())
        .then(data => {
            data.forEach(user => {
                let tr = document.createElement('tr');

                // Tasodifiy davlat kodlari (bayroqlar chiroyli chiqishi uchun)
                const countryCodes = ['uz', 'us', 'gb', 'tr', 'ru', 'ca', 'de', 'fr', 'jp', 'kr'];
                let randomFlag = countryCodes[Math.floor(Math.random() * countryCodes.length)];

                tr.innerHTML = `
                    <td>${user.id}</td>
                    <td>${user.name}</td>
                    <td>${user.username}</td>
                    <td>${user.email}</td>
                    <td>${user.address.suite}</td>
                    <td>${user.address.street}</td>
                    <td>${user.address.city}</td>
                    <td style="text-align:center">
                        <img src="https://flagcdn.com/w40/${randomFlag}.png" width="30" alt="flag">
                    </td>
                `;

                tbody.appendChild(tr);
            });
        })
        .catch(err => console.error("Xatolik:", err));
});
