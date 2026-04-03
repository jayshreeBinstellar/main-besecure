
const EnableMaskingOptions = [
  {label: "User Details", value: "isUserDetailMaskingEnable"},
  {label: "System Details", value: "isSystemDetailMaskingEnable"}
]


const getRoleDetails = () => [
  {
    id: "roleTitle",
    label: "Role Category*",
    suffix: "#20",
    name: "roleTitle",
    isInput: true,
    description: "Specify the role category (e.g., Admin, Manager, User) to determine access scope."
  },
  {
    id: "roleName",
    label: "Name*",
    suffix: "#50",
    name: "roleName",
    isInput: true
  },
  {
    id: "roleDescription",
    label: "Role Description",
    suffix: "#100",
    name: "roleDescription",
    isInput: true,
    description: "Provide a brief explanation of what this role is intended for or the permissions it includes."
  },
// {
//     id: "enable_masking",
//     label: "Enable Masking",
//     name: "enable_masking",
//     isInput: false,
//     isCheckBox: false,
//     description: "Mask or hide sensitive user data based on privacy or security settings.",
//     isCheckBoxGroup: true,
//     checkBoxOptions: EnableMaskingOptions
//   },
//   {
//     id: "isBroadCastMessagePermissionEnable",
//     label: "Allow BroadCast Messaging",
//     name: "isBroadCastMessagePermissionEnable",
//     isInput: false,
//     isCheckBox: true,
//     description: "Grants the ability to send broadcast messages to multiple users or groups."
//   },
];

export { getRoleDetails };