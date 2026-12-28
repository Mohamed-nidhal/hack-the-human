const QUESTIONS = [
 {q:"Quel est le principe de l’ingénierie sociale ?",a:["Réparer un ordinateur","Manipuler une personne pour obtenir des informations ou une action","Accélérer un réseau","Installer un antivirus"],correct:1,why:"L’ingénierie sociale s’appuie sur la manipulation humaine."},
 {q:"Une personne inconnue réclame ton code de connexion. Que faire ?",a:["Le transmettre immédiatement","Le publier en ligne","Refuser et vérifier par un canal officiel","Répondre avec un autre code"],correct:2,why:"Un code de connexion ne doit pas être communiqué."},
 {q:"Quel levier psychologique repose sur un manque de temps ?",a:["L’urgence","La confiance","La curiosité","La patience"],correct:0,why:"La pression du temps réduit les vérifications."},
 {q:"Quel terme désigne les messages électroniques frauduleux ?",a:["Vishing","Smishing","Sauvegarde","Phishing"],correct:3,why:"Le phishing utilise des messages électroniques frauduleux."},
 {q:"Une tentative de fraude par SMS s’appelle…",a:["Vishing","Smishing","Phishing vocal","Chiffrement"],correct:1,why:"Le smishing désigne les tentatives de fraude par SMS."},
 {q:"Quel terme désigne une tentative de fraude par téléphone ?",a:["Vishing","Smishing","Backup","Mise à jour"],correct:0,why:"Le vishing utilise des appels téléphoniques."},
 {q:"Un interlocuteur prétend représenter le support. Quel signal faut-il vérifier ?",a:["La couleur du message","La longueur du texte","Son identité","Le modèle du téléphone"],correct:2,why:"Une identité affirmée ne suffit pas : vérifie-la par un canal officiel connu."},
 {q:"Quel levier fait craindre une conséquence négative ?",a:["La confiance","La peur","La patience","La vérification"],correct:1,why:"La peur peut provoquer une réaction précipitée."},
 {q:"En cas de message suspect contenant un lien, quel est le bon réflexe ?",a:["Cliquer pour vérifier","Partager à tous ses contacts","Ignorer les risques","Ne pas cliquer et vérifier la demande"],correct:3,why:"Il faut éviter le lien reçu et vérifier indépendamment la demande."},
 {q:"Que signifie le réflexe « Stop. Think. Verify. » ?",a:["S’arrêter, réfléchir, vérifier","Cliquer, répondre, partager","Se connecter, acheter, publier","Attendre, oublier, supprimer"],correct:0,why:"Prendre du recul et vérifier est essentiel avant toute action."}
];
const WORDS = [
 {word:"VISHING",row:0,col:0,dir:"V",num:1,clue:"Tentative de fraude par appel téléphonique."},
 {word:"PHISHING",row:0,col:2,dir:"V",num:2,clue:"Messages électroniques frauduleux."},
 {word:"FRAUDE",row:0,col:4,dir:"H",num:3,clue:"Tromperie visant un avantage illégitime."},
 {word:"URGENCE",row:0,col:7,dir:"V",num:4,clue:"Pression du temps qui réduit la vérification."},
 {word:"IDENTITE",row:1,col:11,dir:"V",num:5,clue:"Ce qu’une personne prétend être et qu’il faut contrôler."},
 {word:"SMISHING",row:2,col:0,dir:"H",num:6,clue:"Tentative de fraude par SMS."},
 {word:"PEUR",row:3,col:13,dir:"V",num:7,clue:"Émotion déclenchée par la crainte d’une conséquence."},
 {word:"CONFIANCE",row:4,col:5,dir:"H",num:8,clue:"Sentiment rassurant envers une identité familière."},
 {word:"VERIFIER",row:6,col:6,dir:"H",num:9,clue:"Contrôler une demande par un canal officiel connu."},
 {word:"AUTORITE",row:8,col:4,dir:"H",num:10,clue:"Pouvoir apparent qui rend un interlocuteur crédible."}
];
