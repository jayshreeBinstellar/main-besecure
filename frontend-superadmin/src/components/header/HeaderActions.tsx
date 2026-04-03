// // this component used in the header to render action buttons based on the actions provided by the useHeader hook
// // it receives an array of actions, each action has a label, onClick function, variant, size and className

// import React, { ReactNode } from "react";
// import Button from "../../assets/icons";


// interface HeaderActionsProps {
//   actions: {
//     label: ReactNode;
//     onClick: () => void;
//     variant?: "primary" | "outline" | "ghost";
//     size?: "sm" | "md";
//     className?: string;
//   }[];
// }


// const HeaderActions: React.FC<HeaderActionsProps> = ({ actions }) => (
// <>
//  {actions.map((action, index) => (
//       <Button
//         key={index}
//         variant={action.variant || "outline"}
//         size={action.size || "md"}
//         className={action.className}
//         onClick={action.onClick}
//       > 
//         {action.label}
//       </Button>
//     ))}
// </>
   
// );

// export default HeaderActions;