// import { useEffect } from "react";

// export default function RunCodeWidget() {
//   useEffect(() => {
//     // 1. Create the div dynamically if needed (React handles it here)
//     const container = document.getElementById("runcode");
//     if (!container) return;

//     // 2. Add the widget script
//     const script = document.createElement("script");
//     script.src = "https://rcw.s3.ap-southeast-1.amazonaws.com/widget.js";
//     script.async = true;
//     container.appendChild(script);

//     // 3. Cleanup (optional if the component might unmount)
//     return () => {
//       if (container.contains(script)) {
//         container.removeChild(script);
//       }
//     };
//   }, []);

//   return (
//     <div
//       id="runcode"
//       data-key="d24904ffd21cf41b3ad0a1c1bd22d19a"
//       style={{ width: "100vw", height: "100vh", margin: 0, padding: 0 }}
//     ></div>
//   );
// }
