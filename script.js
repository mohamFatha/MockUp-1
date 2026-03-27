// function fact(n) {
//     if (n === 0) {
//         return 1;
//     }
//     return n * fact(n - 1);
// }

// function applique(f, tab) {
//     let result = [];
//     for (let i = 0; i < tab.length; i++) {
//         result.push(f(tab[i]));
//     }
//     return result;
// }

// console.log(fact(5))
// console.log(applique(fact, [1, 2, 3, 4, 5]))
// console.log(applique(function(n) { return (n+1); } , [1,2,3,4,5,6]));

// let msgs = [
//   {
//     msg: "Hello World",
//     pseudo: "Emilie",
//     date: new Date().toLocaleString()
//   },
//   {
//     msg: "Blah Blah",
//     pseudo: "Sarah",
//     date: new Date().toLocaleString()
//   },
//   {
//     msg: "I love cats",
//     pseudo: "Biova",
//     date: new Date().toLocaleString()
//   }
// ];

function update(msgArray) {
    const list = document.getElementById("message-list");
    list.innerHTML = "";

    msgArray.forEach(function (item) {
        if (typeof item.msg !== "string") return;
        const li = document.createElement("li");
        li.innerHTML = `
            <strong>${item.pseudo}</strong> 
            <em>(${item.date})</em><br>
            ${item.msg}
        `;

        list.appendChild(li);
    });
}

// fetch('https://d8a21f0e-df96-4daf-817e-176cc9c4a543-00-3a6141x2sapiu.worf.replit.dev/msg/getAll')
// .then(function(response) {
//   return response.json();
// })
// .then(function(data) {
//   if (data.length > 0) {
//     alert(data[0]);
//   } else {
//     alert("Aucun message disponible");
//   }
// })
// .catch(function(error) {
//   console.error("Erreur lors de la récupération des messages :", error);
// });

function fetchMessages() {
    fetch('https://d8a21f0e-df96-4daf-817e-176cc9c4a543-00-3a6141x2sapiu.worf.replit.dev/msg/getAll')
        .then(response => response.json())
        .then(data => {
            update(data);
        })
        .catch(error => {
            console.error("Erreur lors de la récupération des messages :", error);
        });
}

function postMessage(pseudo, msg) {
    const encodedPseudo = encodeURIComponent(pseudo);
    const encodedMsg = encodeURIComponent(msg);

    fetch(`https://d8a21f0e-df96-4daf-817e-176cc9c4a543-00-3a6141x2sapiu.worf.replit.dev/msg/post/${encodedPseudo}/${encodedMsg}`)
        .then(response => response.json())
        .then(data => {
            if (data.code === 1) {
                console.log("Message posté avec succès, id =", data.id);
                // fetchMessages();
            } else {
                console.error("Erreur lors de l'envoi du message");
            }
        })
        .catch(error => console.error("Erreur fetch postMessage :", error));
}

document.getElementById("send-button").addEventListener("click", function () {
    const pseudoInput = document.getElementById("pseudo-input").value || "Anonyme";
    const msg = document.querySelector("textarea").value;

    if (msg.trim() !== "") {
        postMessage(pseudoInput, msg);
        document.querySelector("textarea").value = "";
        document.getElementById("pseudo-input").value = "";
    }
});

document.getElementById("refresh-button").addEventListener("click", fetchMessages);

document.getElementById("theme-button").addEventListener("click", function () {
    document.body.classList.toggle("dark");
});

fetchMessages();