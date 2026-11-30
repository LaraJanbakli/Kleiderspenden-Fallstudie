// die Seite immer oben beginnt beim Neuladen
if(`scrollRestoration`in history){
    history.scrollRestoration=`manual`;
}
window.scrollTo(0,0);
// Elemente im DOM suchen
const registrierungsButton=document.getElementById("registrier-button");
const abgabeButton=document.getElementById("abgabe-button");
const abholungsButton=document.getElementById("abholung-button");
const datenSection=document.querySelector(".daten-section");
const formularSection=document.querySelector(".formular-section");
const hiddenFielder=document.querySelectorAll(".hidden-field");
const bestätigung=document.getElementById("bestaetigung");
const bestaetigungsNachricht=document.querySelector(".bestaetigung-nachricht");

// Veriable zur Speicherung der gewählten Spendenart initialisieren
 let spendenWahl="";

// Event-listener für den  registrierungsButton hinzufügen
registrierungsButton.addEventListener("click",function(){
     // sanft zum formular-section scrollen
     formularSection.scrollIntoView({behavior:"smooth"});    
});

//Event-listener für den Abholungsbutton hinzufügen
abholungsButton.addEventListener("click",function(){
     // daten-section einblenden
      datenSection.removeAttribute("hidden");
     //  zeigen von verborgen Felder(adresse, Email und Telefonnummer)
      hiddenFielder.forEach(function(ele){
     ele.style.display="";
});
     // spendenart auf "Sammelfahrzeug rufen" setzen
     spendenWahl="Sammelfahrzeug rufen";
      datenSection.scrollIntoView({behavior:"smooth"});
});

// Event-listener für den abgabebutton hinzufügen
abgabeButton.addEventListener("click",function(){
     datenSection.removeAttribute("hidden");
     hiddenFielder.forEach(function(ele){
     ele.style.display="none";
});
     spendenWahl="Abgabe im Büro";
     datenSection.scrollIntoView({behavior:"smooth"});
});
 
// Verarbeitung des Formular-Absendeereigneisses
datenSection.addEventListener("submit",function(event){
     // Verhindern des standardmäßigen Neuladens der Seite
     event.preventDefault();

     // Auswählen des Fehlermeldungselement
     // und von vorherigen Nachrichten leeren 
     const fehlerText=document.getElementById("fehler-text");
     fehlerText.textContent="";

     // Feldwerte Abrufen
     const vorname=document.getElementById("vorname").value;
     const nachname=document.getElementById("nachname").value;
     const strasse=document.getElementById("strasse").value;
     const plz=document.getElementById("plz").value;
     const stadt=document.getElementById("stadt").value;
     const returnName=document.getElementById("return-name");
     const ort=document.querySelector("#ort");
     const kleidung=[];
     const adresse=strasse+" , "+plz+" "+stadt;
     document.getElementById("Krisengebiet").textContent=ort.options[ort.selectedIndex].text;
     const checkbox=document.querySelectorAll(`input[name="kleidung[]"]:checked`);
     

     // überprüfen ob Vor- und Nachname eingegeben wurden
     if(!vorname || !nachname){
          fehlerText.textContent="Bitte Vor und Nachname ausfüllen";
          return;
     }

     // Prüfen ob die PLZ mit 22 beginnt
     if(spendenWahl==="Sammelfahrzeug rufen"){if(plz.substring(0,2)!=="22"){
          fehlerText.textContent="Die Abholadresse liegt leider außerhalb unseres Abholgebiets";
               return;
           }};

     // Prüfen ob die Vollständige Adresse eingegeben wurde
     if(spendenWahl==="Sammelfahrzeug rufen"){
          if(!strasse||!stadt||!plz){
               fehlerText.textContent="Bitte die Adresse vollständig eingeben";
               return;
          }
     }
     
     // vollstädige Name in der Bestätigungsnachricht anzeigen
     returnName.textContent=vorname+" "+nachname;
    
     // alle ausgewählten Kleidungsstücke in ein Array sammeln
     checkbox.forEach(function(box){kleidung.push(box.value);});
     const kleidungArt=document.getElementById("kleidung-art");
     // die Kleidungsstücke in Bestaetigungsnachricht zeigen
     kleidungArt.textContent=kleidung.join(" , ");

     // aktuelles Datum und Uhrzeit abrufen
     const zeit=new Date().toLocaleString("de-DE");
     document.getElementById("datum").textContent=zeit;
    
     
     // Funktion zur Bestimmung der Spendeadresse basiert auf der Auswahl
     function adressevonspenden (spendenWahl){
          if(spendenWahl==="Abgabe im Büro"){
               document.getElementById("wahl").textContent="Musterstraße 24, 22113 Musterstadt";
          }else{
               document.getElementById("wahl").textContent=adresse;
          }
     };
     // Aufrufen die Funktion , um die Adresse basiert auf getroffenen Wahl anzeigen
     adressevonspenden(spendenWahl);
     
     // Bestaetigungsnachrich sichrbar machen
     bestaetigungsNachricht.removeAttribute("hidden");
      // daten-Section ausblenden
     datenSection.setAttribute("hidden","true"); 
    // berechnung des Vertikalen Abstand für das Scrollen 
   setTimeout(function(){
     // berechnung des Vertikalen Abstand für das Scrollen
     const yOffset=-250;
     // sanft zur Bestaetigungsnachricht scrollen
     const y=bestaetigungsNachricht.getBoundingClientRect().top+window.pageYOffset+yOffset; 
     window.scrollTo({top:y,behavior:"smooth"});
   },100);

});

// Funktion zum Zurücksetzen des Formulars und Ausblenden der Bestätigung
function leereFormular(){
     // formular-Section wieder sichtbar machen und sanft dorthin scollen
     formularSection.style.display="block";
     formularSection.scrollIntoView({behavior:"smooth"});
     // das Formular-Elemen im DOM suchen
     const formular=document.querySelector("form");
     if(formular){
          // alle Eingabefelder im Formular zurücksetzen
          formular.reset();
          // daten-section ausblenden
          datenSection.setAttribute("hidden","true"); 
     }
     // BestaetigungsNachricht ausblenden falls vorhanden
     if(bestaetigungsNachricht){
          bestaetigungsNachricht.setAttribute("hidden","true");
     }
}

// Event-listener für den registrierungsButton im Hero-Section hizufügen, wenn der Nutzer auf ihn drückt
if(registrierungsButton){
     registrierungsButton.addEventListener("click",leereFormular);       
}

// Event-listener für den Abbrechen-Button hizufügen
const abbrechen=document.getElementById("abbrechen");
if(abbrechen){
     abbrechen.addEventListener("click",leereFormular);
}

// Event-listener für den link im Header hizufügen, wenn der Nutzer auf ihn drückt
const formularid=document.querySelector(`a[href="#formularid"]`);
if(formularid){formularid.addEventListener("click",function(event){
     event.preventDefault();
     leereFormular();
     });
          
}



