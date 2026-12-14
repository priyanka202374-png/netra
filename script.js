//========================
// clock
//========================

function updateClock()
{
    const clock = document.getElementById("clock");

    if(clock)
    {
        clock.textContent = new Date().toLocaleTimeString();

    }
}
updateClock();
setInterval(updateClock, 1000);


//========================
// 2. FLEET SEARCH
//========================

const roverSearch = document.getElementById("roverSearch");
const roverTable = document.getElementById("roverTable");

if(roverSearch && roverTable)
{
    roverSearch.addEventListener("input", function()
    {
        const searchValue = roverSearch.value.toLowerCase();

        const rows = roverTable.querySelectorAll("tr");

        rows.forEach(function(row)
        {
            const rowData = row.textContent.toLowerCase();

            if(rowData.includes(searchValue))
            {
                row.style.display = "";
            }
            else
            {
                row.style.display = "none";
            }
        });
    });
}


//========================
// 3. DISPATCH MISSION
//========================

function dispatchMission()
{
    alert("New Robot Mission Dispatched Successfully!");
}


//========================
// 4. TABLE ROW HOVER
//========================

if(roverTable)
{
    const rows = roverTable.querySelectorAll("tr");

    rows.forEach(function(row)
    {
        row.addEventListener("click", function()
        {
            console.log("Selected Rover:", row.cells[0].textContent);
        });
    });
}

