// JSON data
const singers = [{
        name: "Miley Cyrus",
        dob: "11/23/1992",
        songs: "Wrecking Ball, Flowers"
    },
    {
        name: "Ed Sheeran",
        dob: "02/17/1992",
        songs: "Perfect, Thinking Out Loud"
    },
    {
        name: "Olivia Rodrigo",
        dob: "02/20/2002",
        songs: "Good 4 U, Traitor"
    },
    {
        name: "Drake",
        dob: "10/24/1986",
        songs: "Take Care, One Dance"
    }
];

// Populate table
document.addEventListener("DOMContentLoaded", () => {
    const tableBody = document.getElementById("singerTable");

    singers.forEach((singer, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${singer.name}</td>
            <td>${singer.dob}</td>
            <td>${singer.songs}</td>
        `;

        // Highlight first row
        if (index === 0) {
            row.classList.add("playing");
        }

        tableBody.appendChild(row);
    });
});