const dogs = [
    {
        regNumber: "HD57236",
        name: "Wilson ElPierroBianco",
        breed: "Havanezer",
        owner: "Anna-Lena Koit",
        birthDate: "14.09.1971",
        chip: "968000010758991",
        breeder: "Vivaz Bichon Havanese Kennel",
        region: "Grad Zagreb",
        certDate: "17.09.2022",
        status: "Aktivan"
    },
    {
        regNumber: "HD58124",
        name: "Luna Bijeli Anđeo",
        breed: "Maltezer",
        owner: "Marko Horvat",
        birthDate: "22.03.2020",
        chip: "968000010234567",
        breeder: "Bijeli San Kennel",
        region: "Splitsko-dalmatinska",
        certDate: "15.06.2023",
        status: "Aktivan"
    },
    {
        regNumber: "HD59847",
        name: "Max Royal Pride",
        breed: "Pudl",
        owner: "Petra Kovačić",
        birthDate: "10.11.2019",
        chip: "968000010345678",
        breeder: "Royal Poodle Croatia",
        region: "Primorsko-goranska",
        certDate: "08.03.2022",
        status: "Aktivan"
    },
    {
        regNumber: "HD60123",
        name: "Bella Snowflake",
        breed: "Bichon Frise",
        owner: "Ivan Novak",
        birthDate: "05.07.2021",
        chip: "968000010456789",
        breeder: "Snowflake Bichon Kennel",
        region: "Grad Zagreb",
        certDate: "12.11.2023",
        status: "Aktivan"
    },
    {
        regNumber: "HD61234",
        name: "Coco Mała Princeza",
        breed: "Havanezer",
        owner: "Ana Babić",
        birthDate: "18.01.2022",
        chip: "968000010567890",
        breeder: "Mala Princeza Kennel",
        region: "Osječko-baranjska",
        certDate: "20.04.2024",
        status: "Aktivan"
    },
    {
        regNumber: "HD62015",
        name: "Charlie Zlatni Dečko",
        breed: "Yorkshire Terier",
        owner: "Tomislav Jurić",
        birthDate: "12.05.2021",
        chip: "968000010678901",
        breeder: "Zlatni Terier Kennel",
        region: "Grad Zagreb",
        certDate: "03.08.2023",
        status: "Aktivan"
    },
    {
        regNumber: "HD63187",
        name: "Daisy Morska Vila",
        breed: "Portugalski vodeni pas",
        owner: "Lucija Perić",
        birthDate: "28.09.2020",
        chip: "968000010789012",
        breeder: "Morska Vila Kennel",
        region: "Istarska",
        certDate: "19.01.2024",
        status: "Aktivan"
    },
    {
        regNumber: "HD64298",
        name: "Rocky Vjetar Planina",
        breed: "Pudl",
        owner: "Mirko Blažević",
        birthDate: "15.06.2019",
        chip: "968000010890123",
        breeder: "Planinski Pudl Kennel",
        region: "Primorsko-goranska",
        certDate: "27.05.2022",
        status: "Aktivan"
    },
    {
        regNumber: "HD65341",
        name: "Mia Snježna Pahulja",
        breed: "Maltezer",
        owner: "Sandra Knežević",
        birthDate: "03.12.2021",
        chip: "968000010901234",
        breeder: "Snježna Pahulja Kennel",
        region: "Varaždinska",
        certDate: "14.09.2023",
        status: "Aktivan"
    },
    {
        regNumber: "HD66472",
        name: "Bruno Jadranski Princ",
        breed: "Bichon Frise",
        owner: "Nikola Matić",
        birthDate: "21.04.2020",
        chip: "968000011012345",
        breeder: "Jadranski Princ Kennel",
        region: "Splitsko-dalmatinska",
        certDate: "08.11.2022",
        status: "Aktivan"
    },
    {
        regNumber: "HD67593",
        name: "Lola Crvena Ruža",
        breed: "Havanezer",
        owner: "Ivana Pavlović",
        birthDate: "17.08.2022",
        chip: "968000011123456",
        breeder: "Crvena Ruža Kennel",
        region: "Grad Zagreb",
        certDate: "22.03.2024",
        status: "Aktivan"
    },
    {
        regNumber: "HD68614",
        name: "Rex Slavonski Vitez",
        breed: "Irski vodeni španjel",
        owner: "Stjepan Vuković",
        birthDate: "09.02.2021",
        chip: "968000011234567",
        breeder: "Slavonski Vitez Kennel",
        region: "Osječko-baranjska",
        certDate: "11.07.2023",
        status: "Aktivan"
    },
    {
        regNumber: "HD69725",
        name: "Zara Kristalni Cvijet",
        breed: "Yorkshire Terier",
        owner: "Maja Šimić",
        birthDate: "30.11.2020",
        chip: "968000011345678",
        breeder: "Kristalni Cvijet Kennel",
        region: "Istarska",
        certDate: "16.02.2023",
        status: "Aktivan"
    },
    {
        regNumber: "HD70836",
        name: "Toby Sunčani Zrak",
        breed: "Pudl",
        owner: "Darko Marić",
        birthDate: "25.07.2019",
        chip: "968000011456789",
        breeder: "Sunčani Zrak Kennel",
        region: "Splitsko-dalmatinska",
        certDate: "29.10.2022",
        status: "Aktivan"
    },
    {
        regNumber: "HD71947",
        name: "Sophie Bijela Lađa",
        breed: "Maltezer",
        owner: "Kristina Novak",
        birthDate: "14.03.2021",
        chip: "968000011567890",
        breeder: "Bijela Lađa Kennel",
        region: "Primorsko-goranska",
        certDate: "05.12.2023",
        status: "Aktivan"
    },
    {
        regNumber: "HD72058",
        name: "Oscar Plavi Horizont",
        breed: "Portugalski vodeni pas",
        owner: "Filip Kovač",
        birthDate: "08.10.2022",
        chip: "968000011678901",
        breeder: "Plavi Horizont Kennel",
        region: "Istarska",
        certDate: "18.05.2024",
        status: "Aktivan"
    },
    {
        regNumber: "HD73169",
        name: "Ruby Crveni Rubin",
        breed: "Bichon Frise",
        owner: "Laura Babić",
        birthDate: "19.01.2020",
        chip: "968000011789012",
        breeder: "Crveni Rubin Kennel",
        region: "Grad Zagreb",
        certDate: "24.06.2022",
        status: "Aktivan"
    },
    {
        regNumber: "HD74270",
        name: "Duke Zeleni Brijeg",
        breed: "Havanezer",
        owner: "Josip Tomić",
        birthDate: "27.05.2021",
        chip: "968000011890123",
        breeder: "Zeleni Brijeg Kennel",
        region: "Varaždinska",
        certDate: "13.09.2023",
        status: "Aktivan"
    },
    {
        regNumber: "HD75381",
        name: "Chloe Zlatni Sjaj",
        breed: "Yorkshire Terier",
        owner: "Martina Lovrić",
        birthDate: "06.08.2022",
        chip: "968000011901234",
        breeder: "Zlatni Sjaj Kennel",
        region: "Splitsko-dalmatinska",
        certDate: "31.01.2025",
        status: "Aktivan"
    },
    {
        regNumber: "HD76492",
        name: "Jack Srebrni Vuk",
        breed: "Pudl",
        owner: "Igor Horvat",
        birthDate: "11.04.2020",
        chip: "968000012012345",
        breeder: "Srebrni Vuk Kennel",
        region: "Osječko-baranjska",
        certDate: "07.08.2022",
        status: "Aktivan"
    }
];

let filteredDogs = [...dogs];

document.addEventListener('DOMContentLoaded', () => {
    displayDogs(dogs);
    // Lisa Enter-klahvi kuularid alles siis, kui DOM on laetud
    document.getElementById('searchInput').addEventListener('keyup', function(e) {
        if (e.key === 'Enter') searchDogs();
    });

    document.getElementById('ownerSearch').addEventListener('keyup', function(e) {
        if (e.key === 'Enter') searchDogs();
    });
});


function displayDogs(dogsToDisplay) {
    const tbody = document.getElementById('resultsTable');
    
    if (dogsToDisplay.length === 0) {
        tbody.innerHTML = `
            <tr>
                <td colspan="9" style="text-align: center; padding: 40px; color: #666;">
                    Nema rezultata koji odgovaraju zadanim kriterijima pretraživanja.
                </td>
            </tr>
        `;
        return;
    }

    tbody.innerHTML = dogsToDisplay.map(dog => `
        <tr>
            <td class="reg-number">${dog.regNumber}</td>
            <td><strong>${dog.name}</strong></td>
            <td>${dog.breed}</td>
            <td>${dog.owner}</td>
            <td class="chip-number">${dog.chip}</td>
            <td>${dog.region}</td>
            <td>${dog.certDate}</td>
            <td><span class="status-badge status-active">${dog.status}</span></td>
            <td><a href="#" class="view-details" onclick="viewDetails('${dog.regNumber}'); return false;">Detalji →</a></td>
        </tr>
    `).join('');
}

function searchDogs() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const ownerTerm = document.getElementById('ownerSearch').value.toLowerCase();
    
    // Esmalt filtreeri otsinguterminite järgi
    filteredDogs = dogs.filter(dog => 
        (dog.regNumber.toLowerCase().includes(searchTerm) ||
        dog.name.toLowerCase().includes(searchTerm) ||
        dog.chip.includes(searchTerm)) &&
        dog.owner.toLowerCase().includes(ownerTerm)
    );
    
    applyFilters();
}

function applyFilters() {
    const breedFilter = document.getElementById('breedFilter').value;
    const yearFilter = document.getElementById('yearFilter').value;
    const regionFilter = document.getElementById('regionFilter').value;
    const statusFilter = document.getElementById('statusFilter').value;
    
    // Rakenda seejärel valitud filtrid
    let filtered = filteredDogs.filter(dog => {
        const matchBreed = !breedFilter || dog.breed === breedFilter;
        const matchYear = !yearFilter || dog.certDate.includes(yearFilter);
        const matchRegion = !regionFilter || dog.region === regionFilter;
        const matchStatus = !statusFilter || dog.status === statusFilter;
        return matchBreed && matchYear && matchRegion && matchStatus;
    });
    
    displayDogs(filtered);
}

// Funktsioon, mida kutsutakse välja, kui filtrite SELECT-väärtused muutuvad
function filterDogs() {
    // Alusta alati kogu andmehulgaga, et tagada korrektsed tulemused ka peale tekstiotsingu kustutamist.
    // Selgitus: See funktsioon käivitub alati, kui muudetakse SELECT filtreid.
    // Parim lähenemine on: esmalt tee tekstiline otsing ja siis rakenda kõik filtrid.
    // Kuna select-filtritega ei anta tekstiväljade sisu edasi, lähtestame siin otsingu ja käivitame täisfiltreerimise.
    const searchTerm = document.getElementById('searchInput').value.toLowerCase();
    const ownerTerm = document.getElementById('ownerSearch').value.toLowerCase();
    
    filteredDogs = dogs.filter(dog => 
        (dog.regNumber.toLowerCase().includes(searchTerm) ||
        dog.name.toLowerCase().includes(searchTerm) ||
        dog.chip.includes(searchTerm)) &&
        dog.owner.toLowerCase().includes(ownerTerm)
    );
    
    applyFilters();
}

function viewDetails(regNumber) {
    alert(`Otvaranje detaljnog prikaza za registracijski broj: ${regNumber}\n\nOva funkcija bi otvorila novu stranicu s potpunim podacima o psu.`);
}