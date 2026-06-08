function openPage(page){
 document.querySelectorAll('.page').forEach(x=>x.classList.add('hidden'));

 document.getElementById(page).classList.remove('hidden');

 if(page==='labour') render('labour');
 if(page==='material') render('material');
 if(page==='bill') render('bill');
 if(page==='profit') calcProfit();
 if(page==='reports') loadReports();
}

function addData(type){

 let name =
 document.getElementById(type[0]+'_name').value;

 let amount =
 document.getElementById(type[0]+'_amount').value;

 let date =
 document.getElementById(type[0]+'_date').value;

 if(!name || !amount || !date){
   alert("Fill all fields");
   return;
 }

 let arr =
 JSON.parse(localStorage.getItem(type) || "[]");

 let d = new Date(date);

 let months = [
 "JAN","FEB","MAR","APR",
 "MAY","JUN","JUL","AUG",
 "SEP","OCT","NOV","DEC"
 ];

 arr.push({
   name:name,
   amount:Number(amount),
   date:date,
   year:d.getFullYear(),
   month:months[d.getMonth()] +
         "-" +
         String(d.getFullYear()).slice(2)
 });

 localStorage.setItem(
   type,
   JSON.stringify(arr)
 );

 document.getElementById(type[0]+'_name').value='';
 document.getElementById(type[0]+'_amount').value='';
 document.getElementById(type[0]+'_date').value='';

 render(type);
}

function render(type){

 let arr =
 JSON.parse(localStorage.getItem(type) || "[]");

 let search =
 (
 document.getElementById(type[0]+'_search')?.value
 || ''
 ).toLowerCase();

 let html='';

 arr
 .filter(x =>
 x.name.toLowerCase().includes(search)
 )
 .forEach(x=>{

 html += `
 <div class="summary-item">
 <b>${x.name}</b><br>
 Amount: ${x.amount}<br>
 Date: ${x.date}
 </div>
 `;

 });

 document.getElementById(
 type+'_list'
 ).innerHTML = html;
}

function calcProfit(){

 let labour =
 JSON.parse(
 localStorage.getItem("labour") || "[]"
 );

 let material =
 JSON.parse(
 localStorage.getItem("material") || "[]"
 );

 let bill =
 JSON.parse(
 localStorage.getItem("bill") || "[]"
 );

 let labourTotal =
 labour.reduce((a,b)=>a+b.amount,0);

 let materialTotal =
 material.reduce((a,b)=>a+b.amount,0);

 let billTotal =
 bill.reduce((a,b)=>a+b.amount,0);

 let profit =
 billTotal - (labourTotal + materialTotal);

 document.getElementById(
 "profit_box"
 ).innerHTML = `
 Labour : ${labourTotal}<br>
 Material : ${materialTotal}<br>
 Bill : ${billTotal}<br><br>

 <div class="big-result">
 ${profit>=0 ? "PROFIT" : "LOSS"}
 <br>
 ${Math.abs(profit)}
 </div>
 `;
}

function loadReports(){

 let years = {};

 ['labour','material','bill']
 .forEach(type=>{

 JSON.parse(
 localStorage.getItem(type) || "[]"
 )
 .forEach(item=>{

 if(!years[item.year]){
   years[item.year]=[];
 }

 if(
 !years[item.year]
 .includes(item.month)
 ){
   years[item.year]
   .push(item.month);
 }

 });

 });

 let html='';

 Object.keys(years)
 .sort()
 .reverse()
 .forEach(year=>{

 html += `
 <div class="summary-item">
 <b>${year}</b><br><br>
 `;

 years[year]
 .sort()
 .forEach(month=>{

 html += `
 <div style="
 display:flex;
 justify-content:space-between;
 align-items:center;
 margin:5px 0;
 ">

 <span>${month}</span>

 <button
 onclick="downloadMonthReport('${month}')"
 style="
 width:auto;
 padding:6px 10px;
 background:orange;
 color:white;
 border:none;
 border-radius:6px;
 cursor:pointer;
 ">
 Download
 </button>

 </div>
 `;

 });

 html += `</div>`;

 });

 if(html===''){
 html =
 '<div class="summary-item">No Reports Found</div>';
 }

 document.getElementById(
 'reportsList'
 ).innerHTML = html;
}

function downloadMonthReport(month){

 let labour =
 JSON.parse(
 localStorage.getItem("labour") || "[]"
 ).filter(x=>x.month===month);

 let material =
 JSON.parse(
 localStorage.getItem("material") || "[]"
 ).filter(x=>x.month===month);

 let bill =
 JSON.parse(
 localStorage.getItem("bill") || "[]"
 ).filter(x=>x.month===month);

 let text = "";

 text += "REPORT : " + month + "\n\n";

 text += "LABOUR\n";

 labour.forEach(x=>{
 text +=
 x.name +
 " | " +
 x.amount +
 " | " +
 x.date +
 "\n";
 });

 text += "\nMATERIAL\n";

 material.forEach(x=>{
 text +=
 x.name +
 " | " +
 x.amount +
 " | " +
 x.date +
 "\n";
 });

 text += "\nBILL\n";

 bill.forEach(x=>{
 text +=
 x.name +
 " | " +
 x.amount +
 " | " +
 x.date +
 "\n";
 });

 let labourTotal =
 labour.reduce((a,b)=>a+b.amount,0);

 let materialTotal =
 material.reduce((a,b)=>a+b.amount,0);

 let billTotal =
 bill.reduce((a,b)=>a+b.amount,0);

 let profit =
 billTotal -
 (labourTotal + materialTotal);

 text += "\n\n";

 text +=
 "Labour Total : " +
 labourTotal +
 "\n";

 text +=
 "Material Total : " +
 materialTotal +
 "\n";

 text +=
 "Bill Total : " +
 billTotal +
 "\n";

 text +=
 (profit>=0 ? "Profit : " : "Loss : ")
 +
 Math.abs(profit);

 let blob =
 new Blob(
 [text],
 {type:"text/plain"}
 );

 let a =
 document.createElement("a");

 a.href =
 URL.createObjectURL(blob);

 a.download =
 month + "_Report.txt";

 a.click();
}

openPage('home');