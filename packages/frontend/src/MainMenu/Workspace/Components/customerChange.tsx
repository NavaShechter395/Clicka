
// import React, { useState ,useEffect} from 'react';
// import { Button } from '../../../Common/Components/BaseComponents/Button';
// import {useAssignmentStore} from '../../../Stores/Workspace/assigmentStore'


// export const CustomerChange = () => {

//   const [step, setStep] = useState<'question' | 'options' | 'selectRoom'>('question');
//   const [mode, setMode] = useState<'swap' | 'move' | null>(null);
//   const [selectedRoomId, setSelectedRoomId] = useState<string>('');
//   const [spaces, setSpaces] = useState<any[]>([]);
//   const {getAllSpaces}=useAssignmentStore();

//   const handleNext = () => setStep('options');

//   const handleSelectMode = (selectedMode: 'swap' | 'move') => {
//     setMode(selectedMode);
//     setStep('selectRoom');
//     setSelectedRoomId('');
//   };

//   const handleConfirm  = async ()=> {
//     if (!selectedRoomId || !occupiedRoom?.id) return;
//     if (mode === 'swap') {
//             // החלפה בין שני לקוחות
//             try {
//               const selectedRoom = rooms.find(r => r.id === selectedRoomId);
//               if (!selectedRoom?.currentCustomerId || !occupiedRoom.currentCustomerId) return;
        
//               // 1. נעדכן את החדר הנבחר שיקבל את הלקוח הנוכחי
//               await updateRoom(selectedRoomId, {
//                 currentCustomerId: occupiedRoom.currentCustomerId,
//                 status: 'OCCUPIED',
//               });
        
//               // 2. נעדכן את החדר המקורי שיקבל את הלקוח שהיה בחדר החדש
//               await updateRoom(occupiedRoom.id, {
//                 currentCustomerId: selectedRoom.currentCustomerId,
//                 status: 'OCCUPIED',
//               });
        
//               onClose(); // סגירת הדיאלוג אחרי הצלחה
//             } catch (error) {
//               console.error('שגיאה בהחלפה:', error);
//             }   
//     } else if (mode === 'move') {
//         try {
//             // 1. מחיקת ההקצאה הנוכחית
//             await updateRoom(occupiedRoom.id, {
//               currentCustomerId: null,
//               status: 'AVAILABLE',
//             });
      
//             // 2. הקצאת חדר חדש
//             await updateRoom(selectedRoomId, {
//               currentCustomerId: occupiedRoom.currentCustomerId,
//               status: 'OCCUPIED',
//             });
      
//             onClose();
//           } catch (error) {
//             console.error('שגיאה בהעברה:', error);
//           }
//         }
//     }
//   };

//   const handleCancel = () => {
//     setStep('question');
//     setMode(null);
//     setSelectedRoomId('');
//   };
// //שליפת כל החללים
//   useEffect(() => {
//     if (step === 'selectRoom') {
//       const fetchSpaces = async () => {
//         try {
//           const allSpaces = await getAllSpaces();
//           setSpaces(allSpaces);
//         } catch (error) {
//           console.error('שגיאה בעת שליפת חללים:', error);
//         }
//       };
//       fetchSpaces();
//     }
//        //eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [step]);
//   //סינון לפי מצב החלל
//   const filteredSpaces = mode === 'swap'
//     ? spaces.filter((s) => s.status === 'OCCUPIED')
//     : spaces.filter((s) => s.status === 'AVAILABLE');
// //הכותרת-מתאימה למצב החלל שנבחר
//   const titleText =
//     mode === 'swap'
//       ? 'בחר חלל תפוס שמוכן להחלפה:'
//       : 'בחר חלל זמין להקצאה:';


//   return (
//     <div className="p-4 rounded-md border border-gray-300 bg-white max-w-xl mx-auto">
//       {step === 'question' && (
//         <>
//           <p className="text-lg font-semibold mb-4">
//             החלל תפוס, אי אפשר להקצות אותו ללקוח נוסף.
//             <br />
//             האם אתה רוצה להעביר את הלקוח לחלל חדש?
//           </p>
//           <div className="flex justify-end gap-2">
//             <Button onClick={handleNext}>כן</Button>
//           </div>
//         </>
//       )}

//       {step === 'options' && (
//         <>
//           <p className="text-md font-semibold mb-2">בחר פעולה:</p>
//           <div className="flex gap-4 mb-4">
//             <Button onClick={() => handleSelectMode('swap')}>החלף עם לקוח אחר</Button>
//             <Button onClick={() => handleSelectMode('move')}>הקצה חלל חדש פנוי</Button>
//           </div>
//           <Button variant="secondary" onClick={handleCancel}>
//             ביטול
//           </Button>
//         </>
//       )}

//       {step === 'selectRoom' && (
//         <>
//           <p className="text-md font-semibold mb-2">{titleText}</p>
//           <p className="text-md font-semibold mb-2">
//             בחר חלל {mode === 'swap' ? 'לתחלופה' : 'לפינוי'}:
//           </p>
//           <select
//             value={selectedRoomId}
//             onChange={(e) => setSelectedRoomId(e.target.value)}
//             className="w-full p-2 border border-gray-300 rounded mb-4"
//           >
//             <option value="">בחר חלל</option>
//              {filteredSpaces.map((space) => (
//               <option key={space.id} value={space.id}>
//                 {space.name || `חלל ${space.id}`}
//               </option>
//             ))}
//           </select>
//           <div className="flex justify-end gap-2 mt-4">
//             <Button variant="secondary" onClick={handleCancel}>
//               ביטול
//             </Button>
//             <Button disabled={!selectedRoomId} onClick={handleConfirm}>
//               אישור
//             </Button>
//           </div>
//         </>
//       )}
//     </div>
//   );
// };
