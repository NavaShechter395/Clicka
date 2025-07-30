
// import React, { useEffect, useState } from 'react';
// import { Button } from '../../../Common/Components/BaseComponents/Button';
// import { useWorkSpaceStore } from '../../../Stores/Workspace/workspaceStore';
// import { Space } from 'shared-types';
// import { SpaceStatus } from 'shared-types';
// import { useAssignmentStore } from '../../../Stores/Workspace/assigmentStore';
// import "../Css/customerChange.css";
// import { useNavigate } from 'react-router-dom';
// import { useLocation } from 'react-router-dom';
// import { useCustomerStore } from '../../../Stores/LeadAndCustomer/customerStore';

// export enum AssignmentStatus {
//     ACTIVE = "ACTIVE",
//     ENDED = "ENDED",
//     SUSPENDED = "SUSPENDED",
//     INACTIVE = "INACTIVE"
// }

// export const CustomerChange = () => {
//     const [step, setStep] = useState<'question' | 'options' | 'selectRoom' | 'swap' | 'move'>('question');
//     const [mode, setMode] = useState<'swap' | 'move' | null>(null);
//     const [selectedRoomId, setSelectedRoomId] = useState<string>('');
//     const [spaces, setSpaces] = useState<Space[]>([]);
//     const [message, setMessage] = useState<string | null>(null);
//     const [messageType, setMessageType] = useState<'success' | 'error' | null>(null);
//     const [fromDate, setFromDate] = useState<string>('');
//     const [toDate, setToDate] = useState<string>('');
//     const {customers,fetchCustomers} = useCustomerStore(); 
//     const { getAssignments, assignments } = useAssignmentStore();
//     // const { getAllWorkspace, updateWorkspace, deleteWorkspace, createWorkspace, workSpaces } = useWorkSpaceStore();

//     const location = useLocation();
//     const state = location.state || {};
  
//     const customerId = state.customerId;
//     const workspaceId = state.workspaceId;
//     const displayDate = state.displayDate;

//     useEffect(() => {
//         if (step === 'selectRoom') {
//             // getAllWorkspace().then(() => {
//                 getAssignments();
//                 // setSpaces(workSpaces.filter((s) => s));
//             }
//  } ,[]);
        
//         // eslint-disable-next-line @typescript-eslint/no-unused-vars
//     // }, [step, getAllWorkspace, workSpaces]);
//     const filteredSpaces = (() => {
//         if (mode === 'swap') {
//             return spaces.filter(
//                 (s) => s.status === SpaceStatus.OCCUPIED && !!s.currentCustomerId
//             );
//         }

//         if (mode === 'move') {
//             const start = fromDate ? new Date(fromDate) : null;
//             const end = toDate ? new Date(toDate) : null;
//             if (!start || !end) return [];

//             return spaces.filter((space) => {
//                 // סינון לפי סטטוס החלל
//                 if (space.status !== SpaceStatus.AVAILABLE) return false;

//                 // סינון הקצאות של אותו חלל בלבד
//                 const spaceAssignments = assignments.filter(
//                     (a) => a.workspaceId === space.id && a.status === AssignmentStatus.ACTIVE
//                 );

//                 // בדיקת חפיפה בטווח התאריכים
//                 const hasConflict = spaceAssignments.some((assignment) => {
//                     const assignedStart = new Date(assignment.assignedDate);
//                     const assignedEnd = assignment.unassignedDate
//                         ? new Date(assignment.unassignedDate)
//                         : null;

//                     return (
//                         (!assignedEnd || assignedEnd >= start) &&
//                         assignedStart <= end
//                     );
//                 });

//                 return !hasConflict;
//             });
//         }

//         return [];
//     })();

//     const navigate = useNavigate();
//     const handleCancelchange = () => {
//         navigate(-1);
//     };
//     const titleText = mode === 'swap'
//         ? 'בחר חלל תפוס שמוכן להחלפה:'
//         : 'בחר חלל זמין להקצאה:';

//     // const handleConfirm = async () => {
//     //     if (!selectedRoomId) return;

//     //     const selectedRoom = spaces.find((r) => r.id === selectedRoomId);
//     //     if (!selectedRoom) return;

//     //     try {
//     //         if (mode === 'swap') {
//     //             if (!selectedRoom.currentCustomerId) {
//     //                 setMessage('לא ניתן להחליף – החלל הנבחר אינו תפוס בפועל.');
//     //                 setMessageType('error');
//     //                 return;
//     //             }

//     //             await updateWorkspace({
//     //                 ...selectedRoom,
//     //                 status: SpaceStatus.OCCUPIED,
//     //             }, selectedRoom.id!);

//     //             setMessage(`ההחלפה בוצעה בהצלחה עם החדר: ${selectedRoom.name || selectedRoom.id}`);
//     //             setMessageType('success');
//     //         } 
//     //else if (mode === 'move') {
//     //             const currentRoom = spaces.find((s) => s.status === SpaceStatus.OCCUPIED && s.currentCustomerId);
//     //             if (!currentRoom) {
//     //                 setMessage('לא נמצא חדר נוכחי להעברה.');
//     //                 setMessageType('error');
//     //                 return;
//     //             }

//     //             const currentAssignment1 = assignments.find(
//     //                 (a) => a.workspaceId === currentRoom.id && a.status === AssignmentStatus.ACTIVE
//     //               );
                  
//     //               const currentAssignment2 = assignments.find(
//     //                 (a) => a.workspaceId === currentRoom.id && a.status === AssignmentStatus.ACTIVE
//     //               );
                  
//     //               if (!currentAssignment) {
//     //                 setMessage('לא נמצאה הקצאה קיימת למחיקה.');
//     //                 setMessageType('error');
//     //                 return;
//     //               }
                  
//     //               // 1. מחיקת ההקצאה הקיימת
//     //               await deleteWorkspace(currentAssignment.id!);
                  
//     //               // 2. יצירת הקצאה חדשה
//     //               await createWorkspace({
//     //                 id: selectedRoom.id,
//     //                 name: selectedRoom.name,
//     //                 description: selectedRoom.description,
//     //                 type: selectedRoom.type,
//     //                 status: SpaceStatus.OCCUPIED, 
//     //                 workspaceMapId: selectedRoom.workspaceMapId,
//     //                 currentCustomerId: currentAssignment.customerId,
//     //                 currentCustomerName: '',
//     //                 positionX: selectedRoom.positionX,
//     //                 positionY: selectedRoom.positionY,
//     //                 width: selectedRoom.width,
//     //                 height: selectedRoom.height,
//     //                 location: selectedRoom.location,
//     //                 createdAt: new Date().toISOString(),
//     //                 updatedAt: new Date().toISOString(),
//     //               });
                  
                  
//     //               // 3. עדכון סטטוס לחללים
//     //               await updateWorkspace({
//     //                 ...currentRoom,
//     //                 currentCustomerId: '',
//     //                 currentCustomerName: '',
//     //                 status: SpaceStatus.AVAILABLE,
//     //               }, currentRoom.id!);
                  
//     //               await updateWorkspace({
//     //                 ...selectedRoom,
//     //                 status: SpaceStatus.OCCUPIED,
//     //               }, selectedRoom.id!);
                  
//     //             setMessage(`העברת הלקוח בוצעה לחדר: ${selectedRoom.name || selectedRoom.id}`);
//     //             setMessageType('success');
//     //             setToDate('');
//     //             setFromDate('');
//     //         }
//     //     } catch (error) {
//     //         setMessage('אירעה שגיאה בעת ביצוע הפעולה.');
//     //         setMessageType('error');
//     //     }
//     // };

// const handleConfirm = async () => {

// }


//     const handleCancel = () => {
//         setStep('question');
//         setMode(null);
//         setSelectedRoomId('');
//         setMessage(null);
//         setMessageType(null);
//     };

//     const handleSelectMode = (selectedMode: 'swap' | 'move') => {
//         setMode(selectedMode);
//         setStep('selectRoom');
//         setSelectedRoomId('');
//         setMessage(null);
//         setMessageType(null);
//     };

//     // const location = useLocation();
//     // const { space, room, displayDate } = location.state || {};

//     return (
//         <div className="p-4 rounded-md border border-gray-300 bg-white max-w-xl mx-auto">
//             {message && (
//                 <div className={`p-2 mb-4 rounded text-sm ${messageType === 'success' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
//                     {message}
//                 </div>
//             )}

//             {step === 'question' && (
//                 <>
//                     <p className="text-lg font-semibold mb-4">
//                         החלל תפוס, אי אפשר להקצות אותו ללקוח נוסף.
//                         <br />
//                         האם אתה רוצה להעביר את הלקוח לחלל חדש?
//                     </p>
//                     <div className="button-group">
//                         <Button onClick={() => setStep('options')}>כן</Button>
//                         <Button variant="secondary" onClick={handleCancelchange}>לא</Button>
//                     </div>

//                 </>

//             )}

//             {step === 'options' && (
//                 <>
//                     <p className="text-md font-semibold mb-2">בחר פעולה:</p>
//                     <div className="button-group">
//                         <Button onClick={() => setStep('swap')}>החלף עם לקוח אחר</Button>
//                         <Button onClick={() => setStep('move')}>הקצה חלל חדש פנוי</Button>
//                         {/* <Button onClick={() => handleSelectMode('swap')}>החלף עם לקוח אחר</Button>
//                         <Button onClick={() => handleSelectMode('move')}>הקצה חלל חדש פנוי</Button> */}
//                     </div>
//                     <Button variant="secondary" onClick={handleCancel}>ביטול</Button>

//                 </>
//             )}
//             {step === 'swap'&& <>
 
//             </>

//             }
//             {
//             if(step=== 'move')  {
            
//             }
//             }

//             {step === 'selectRoom' && (
//                 <>
//                     <p className="text-md font-semibold mb-2">{titleText}</p>

//                     {/* {mode === 'move' && (
//                         <div className="grid grid-cols-2 gap-4 mb-4">
//                             <div>
//                                 <label className="block text-sm font-medium">מתאריך:</label>
//                                 <input
//                                     type="date"
//                                     value={fromDate}
//                                     onChange={(e) => setFromDate(e.target.value)}
//                                     className="w-full p-2 border border-gray-300 rounded"
//                                 />
//                             </div>
//                             <div>
//                                 <label className="block text-sm font-medium">עד תאריך:</label>
//                                 <input
//                                     type="date"
//                                     value={toDate}
//                                     onChange={(e) => setToDate(e.target.value)}
//                                     className="w-full p-2 border border-gray-300 rounded"
//                                 />
//                             </div>
//                         </div>
//                     )} */}

//                     <select
//                         value={selectedRoomId}
//                         onChange={(e) => setSelectedRoomId(e.target.value)}
//                         className="w-full p-2 border border-gray-300 rounded mb-4"
//                     >
//                         <option value="">בחר חלל</option>
//                         {filteredSpaces.map((space) => (
//                             <option key={space.id} value={space.id}>
//                                 {space.name || `חלל ${space.id}`}
//                             </option>
//                         ))}
//                     </select>
//                     <div className="button-group">
//                         <Button variant="secondary" onClick={handleCancel}>ביטול</Button>
//                         <Button disabled={!selectedRoomId} onClick={handleConfirm}>אישור</Button>
//                     </div>

//                 </>
//             )}
//         </div>
//     );
// };
