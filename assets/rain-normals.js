/* Rounded long-term monthly average rainfall (mm), January to December.
   These are approximate values for teaching and quick estimates only.
   For design work, use the official IMD station normals. */
window.RAIN_NORMALS = [
  {city:"Mumbai", state:"Maharashtra", mm:[1,1,0,1,11,490,840,550,340,90,15,5],
   why:"Almost all of the rain falls from June to September, with a huge July peak, when the southwest monsoon hits the Konkan coast."},
  {city:"Mangaluru", state:"Karnataka", mm:[3,1,5,30,170,1000,1050,620,290,200,70,15],
   why:"The Western Ghats force the monsoon winds to rise, so the coast gets over 3,000 mm, mostly in June and July."},
  {city:"Chennai", state:"Tamil Nadu", mm:[25,6,4,15,45,55,95,125,120,270,375,165],
   why:"The wettest months are October and November. Chennai sits in the rain shadow of the southwest monsoon and gets most rain from the northeast monsoon."},
  {city:"Thiruvananthapuram", state:"Kerala", mm:[20,20,40,120,230,330,215,165,180,280,200,70],
   why:"Two peaks: June, when the southwest monsoon arrives, and October, when the northeast monsoon and retreating monsoon bring a second wet spell."},
  {city:"Bengaluru", state:"Karnataka", mm:[3,5,15,45,115,90,110,135,195,180,60,20],
   why:"The peak comes late, in September and October. Being on the plateau, Bengaluru gets modest monsoon rain and strong post-monsoon thunderstorms."},
  {city:"Hyderabad", state:"Telangana", mm:[8,8,12,20,30,105,165,180,165,100,25,5],
   why:"Moderate rain from June to October on the Deccan plateau, far from both coasts."},
  {city:"Pune", state:"Maharashtra", mm:[1,1,3,10,30,140,190,125,130,75,25,5],
   why:"Just east of the Ghats, Pune is partly in the rain shadow, so it gets far less than Mumbai in the same months."},
  {city:"Delhi", state:"Delhi", mm:[19,20,15,10,30,75,210,235,120,15,5,10],
   why:"Short monsoon from July to September. Small winter rain from western disturbances in January and February."},
  {city:"Jaipur", state:"Rajasthan", mm:[8,8,5,5,15,60,190,180,85,15,3,3],
   why:"Semi-arid: a short July and August monsoon and very dry months for the rest of the year."},
  {city:"Jaisalmer", state:"Rajasthan", mm:[2,3,3,2,8,25,70,70,25,3,1,2],
   why:"Thar Desert. Even the monsoon months bring very little, about 200 mm in a whole year."},
  {city:"Bhopal", state:"Madhya Pradesh", mm:[10,5,5,3,10,135,375,320,190,40,15,8],
   why:"Central India gets strong monsoon rain in July and August from Bay of Bengal low pressure systems."},
  {city:"Kolkata", state:"West Bengal", mm:[15,25,35,55,140,300,390,350,320,160,25,5],
   why:"Long wet season from June to September, plus pre-monsoon storms (Kalbaishakhi) in April and May."},
  {city:"Guwahati", state:"Assam", mm:[10,20,60,150,280,320,350,260,180,90,15,5],
   why:"Rain starts early: heavy pre-monsoon thunderstorms in April and May, then a long monsoon."},
  {city:"Sohra (Cherrapunji)", state:"Meghalaya", mm:[20,50,190,670,1240,2300,2400,1700,1150,450,70,15],
   why:"One of the wettest places on Earth. Moist air from the Bay of Bengal is pushed up the Khasi Hills, giving over 10,000 mm a year."},
  {city:"Srinagar", state:"Jammu and Kashmir", mm:[55,75,110,95,60,35,60,60,30,30,20,35],
   why:"The wettest months are March and April, from western disturbances. The monsoon hardly reaches the Kashmir valley."}
];
window.MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
