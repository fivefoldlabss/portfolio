const ART = `
.
                                                                                                                 
                                                                                            .                          .                                               
                                                                                                    .. :.:::::..:..:.                                            
                                                                                   +..       ..::----==++++***++++=-=--:::                                       
                                                                             ..  .. ..-:-----+++***#%%%@@@@%%@%%%@@%**+=:.                                       
                                                 ......               .      ...-======+**##%@@%###*++*:----==----*#@@#*=...                                     
                                            .   .  .. ..      ..       .  :--=+=-++##%@@@%%%*=+-=-:--::.  : :::::---+%%#=:.                                      
                                           .        :           ..  .:::---=+*##%%#%+*+=-.:-- .- :::-..... :. ....:==*%++:.                                      
                                                                . .::==-++##%%%*==--:::-----=-:::-:....:::. . .  .--**#=-....:                                   
                                                             . :::==+**%@@##+=--=::*+*#*##****+=----:: .   .   :.--+=++:.  ..                                    
                                   .                       ::-=-==+*##@@*==---+*%%%%%%@@%%@%###+==---: :   .. .:-=+=+:    ..                                     
                                                       ..::--==+#%%%@%*=-==*%%%@@@@@@@@@@@@@%%*+=:-::  :   ::.--++-.:                                            
                                                   :.:=:...::=**#@%%+#*#%@@@@@@@@@@@@@@@@%%@%@+=::-.  :  ::-=++=.                                                
                                         .      ...:-.. :--=+*#%@@%%#%%@@@@@@@@@@@@@%%%##%%%+==-:      :-==+-:. ..    .   .                                        
                                              ..-=:.=. .--=+*+#%@@@@@@@@@@@@@@@@@%%#%#*##%**=-:.  . .:---:                                                  
                                            .:--:  ..::---=+****#%@%@@%@%%%%#***#***#%#%*+=-:. . ::.:               . .  .                                      
                                           .-==.   .=:-----==+++=*=++++*==++==+**+*#%***==:.    .                    .                                           
                                          .-*+-    :.  -:-.-:-:-----::----.:==###%++*=-:                                   .                                     
                                         .-*%+==:  . . . :.- .:..--=+=+#*%%@%#*+==-: .                              .    --                                       
                                        ::=*@#*+++=-==-=-=++++=++**#%%%%%*+-=+=--.:.                                     .                                         
                                     .  .-:-+%@%###*####%@@@%@@@@%%**===--:.:.  ...  .    ..           . .            .                                         
                                   .  ..  ..:--=++*+***#*++-+-++=--:.:......... .  .           .                      .                                         
                                              ....::.-:-....:.          ...  . ..                .                       . .                                     
                                                     .     .  .  .      .  .:       ..                                     .                                    
                                                          .                                                   ..                                                
                                                                :                         .               .         .   .                                        
                                             .              . .                                               .        .                                       
                                                                    -                                                                                              
                                    .                                                                                                                             
`;

const RAW = ART.replace(/^\n/, "")
  .split("\n")
  .map((line) => line.replace(/\s+$/, ""));

const SIGNIFICANT = RAW.filter((line) => (line.match(/\S/g)?.length ?? 0) >= 8);
const LEFT = Math.min(
  ...SIGNIFICANT.map((line) => line.length - line.trimStart().length)
);
const RIGHT = Math.max(...SIGNIFICANT.map((line) => line.trimEnd().length));
const FIRST = RAW.findIndex((line) => line.trim() !== "");
const LAST =
  RAW.length -
  1 -
  [...RAW].reverse().findIndex((line) => line.trim() !== "");

const LINES = RAW.slice(FIRST, LAST + 1).map((line) =>
  line.slice(LEFT, RIGHT)
);

const GRADIENT =
  "linear-gradient(115deg, #1e40af 0%, #0891b2 45%, #155e75 100%)";

export default function AsciiGalaxy() {
  return (
    <pre
      aria-hidden="true"
      className="select-none overflow-hidden whitespace-pre bg-clip-text font-mono text-[4.5px] leading-[4.5px] text-transparent"
      style={{
        backgroundImage: GRADIENT,
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
      }}
    >
      {LINES.join("\n")}
    </pre>
  );
}
