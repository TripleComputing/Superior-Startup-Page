var SchoolYear = new Date()
var FourDigitNum = new String("")
var YearNum = new String()
var IntergerString = new String()
var RandomValue = 0
var StudentMatricArray = []
var DOB_Array = []
var DataSets = []
function GenerateStudentDetails()
{
    DataSets = [
     [],[],[],[],
    ]
    document.getElementById("message1").style.color = "red"
    const date = new Date(document.getElementById("date").value).getTime()
    console.log(date)
    if (document.getElementById("lastname").value !== "" && !(document.getElementById("date").value == ""))
    {
        if (!(date < 0)) {
                SchoolYear = new Date().getFullYear()
                const ToYearString = new String(SchoolYear)
                YearNum = ToYearString.substring(2, 4);
                FourDigitNum = ""
                GenerateMatricNum()
                EditTable()
        }
        else
        {
            document.getElementById("message1").innerText = "Date (in milliseconds) can't be less than Jan 1, 1970."
        }
    }
    else
    {
        document.getElementById("message1").innerText = "Please enter your full name to generate a matric number and an email."
    }
}
function GenerateMatricNum() {
    i = 0
    while (i < 4) {
        i++
        RandomValue = Math.floor(Math.random() * 9)
        IntergerString = new String(RandomValue)
        FourDigitNum += IntergerString
    }
    var MatricNumber = new String(YearNum + FourDigitNum)
    DOB_Array.push(document.getElementById("date").value)
    const StudentName = document.getElementById("firstname").value + " " + document.getElementById("lastname").value + " " + document.getElementById("miscname").value 
    const DisplayName = document.getElementById("lastname").value + document.getElementById("firstname").value.slice(0, 1)
    const StudentEmails = DisplayName + MatricNumber + "@babcock.ng"
    StudentMatricArray.push(MatricNumber)
    const MatricArray = new Set(StudentMatricArray).size !== StudentMatricArray.length
    DataSets[0].push(StudentName)
    DataSets[1].push(MatricNumber)
    DataSets[3].push(document.getElementById("date").value)
    DataSets[2].push(StudentEmails)
}
function EditTable()
{
    const Table = document.getElementById("table").getElementsByTagName("tbody")[0]
    const theads = document.getElementById("table").getElementsByTagName("thead")[0].querySelectorAll("thead th").length
    console.log(DataSets.length)
    const NewRow = Table.insertRow(-1)
        var idx = 0
        var IDX = 0
        while (IDX <= theads - 1) 
        {
            var CellData = NewRow.insertCell()
            var TargetArray = DataSets[idx] || []
            var Data = TargetArray[idx]
            CellData.textContent = new String(TargetArray)
            IDX++
            idx++
    }
    document.cookie = 'MatricNumber = ${max-age=31536000; DataSets[1]}; DOB = ${DataSets[3]}; Email=${DataSets[2]}; Name=${DataSets[0]}; path=/; Secure; SameSite=Lax;'
    console.log(document.cookie);

}