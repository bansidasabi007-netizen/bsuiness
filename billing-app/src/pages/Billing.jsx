import { useState, useEffect } from "react";
import { Plus, Printer, Save } from "lucide-react";


    
function Billing() {

    const [showReport, setShowReport] = useState(false);

   const [currentUser, setCurrentUser] = useState(
    localStorage.getItem("currentUser") || ""
);
    // const user = username.toLowerCase().trim();

    // if (
    //     user === "manishbhai" ||
    //     user === "sandipbhai"
    // ) {
    //     localStorage.setItem("currentUser", user);
    //     setCurrentUser(user);
    // } else {
    //     alert("Invalid Username");
    // }

    const [username, setUsername] = useState("");

    const [selectedBill, setSelectedBill] = useState(null);

    const [showHistory, setShowHistory] = useState(false);
    const [suggestions, setSuggestions] = useState([]);
    const [openDropdown, setOpenDropdown] = useState(null);

    const selectItem = (index, item) => {
        if (!rows[index]) return;

        const updatedRows = [...rows];
        updatedRows[index].item = item;
        setRows(updatedRows);
        setOpenDropdown(null);
    };

    const [rows, setRows] = useState([
        {
            item: "",
            weight: "",
            unit: "kg",
            rate: "",
            amount: 0,
        },
    ]);
    const addRow = () => {
        setRows([
            ...rows,
            {
                item: "",
                weight: "",
                unit: "kg",
                rate: "",
                amount: 0,
            },
        ]);
    };

    const handleChange = (index, field, value) => {
        const updatedRows = [...rows];

        updatedRows[index][field] = value;

        const weight = Number(updatedRows[index].weight) || 0;
        const rate = Number(updatedRows[index].rate) || 0;
        const unit = updatedRows[index].unit;

        let weightInKg = weight;

        switch (unit) {
            case "g":
                weightInKg = weight / 1000;
                break;

            case "kg":
                weightInKg = weight;
                break;

            case "q":
                weightInKg = weight * 100;
                break;

            case "ton":
                weightInKg = weight * 1000;
                break;

            default:
                weightInKg = weight;
        }

        updatedRows[index].amount = Math.floor(weightInKg * rate);

        setRows(updatedRows);
    };

    const deleteRow = (index) => {
        const updatedRows = rows.filter(
            (_, i) => i !== index
        );

        setRows(updatedRows);
    };

    const totalWeight = rows.reduce((sum, row) => {
        const weight = Number(row.weight) || 0;

        switch (row.unit) {
            case "g":
                return sum + weight / 1000;

            case "kg":
                return sum + weight;

            case "q":
                return sum + weight * 100;

            case "ton":
                return sum + weight * 1000;

            default:
                return sum + weight;
        }
    }, 0);



    const totalAmount = rows.reduce(
        (sum, row) =>
            sum + Number(row.amount || 0),
        0
    );

    const items = [
        "તાંબું",
        "પિત્તળ",
        "સ્ટીલ",
        "એલ્યુમિનિયમ",
        "તાંબુ આર",
        "પિત્તળ વાસણ",
        "એલ્યુમિનિયમ કાસ્ટિંગ",
        "ઘરેણાં",
        "સર્કિટ",
        "નાની બેટરી",
        "મોટી બેટરી",
        "પેપ્સી ડબ્બા",
        "બ્રેક પાટા",
        "લેમ્પ",
        "ઘડિયાળ",
        "એક્સ-રે",
        "ગડિયા",
        "એલ્યુમિનિયમ છોલ",
        "એસી જાળી",
        "મોટર જાળી"
    ];
    const handleSave = () => {
        const bill = {
            id: Date.now(),
            date: new Date().toISOString(),
            rows: JSON.parse(JSON.stringify(rows)),
            totalWeight,
            totalAmount,
        };

        const updatedBills = [bill, ...savedBills];

        setSavedBills(updatedBills);

        localStorage.setItem(
            `savedBills_${currentUser}`,
            JSON.stringify(updatedBills)
        );

        alert("Bill Saved Successfully");
    };


    const deleteBill = (id) => {

        const updatedBills = savedBills.filter(
            (bill) => bill.id !== id
        );

        setSavedBills(updatedBills);

        localStorage.setItem(
            `savedBills_${currentUser}`,
            JSON.stringify(updatedBills)
        );
    };

    const handlePrint = () => {
        window.print();
    };
    const [savedBills, setSavedBills] = useState([]);

    useEffect(() => {
        if (currentUser) {
            const data = JSON.parse(
                localStorage.getItem(`savedBills_${currentUser}`)
            ) || [];

            setSavedBills(data);
        }
    }, [currentUser]);
    const today = new Date().toDateString();

    const todayBills = savedBills.filter((bill) => {
        if (!bill?.date) return false;
        return new Date(bill.date).toDateString() === today;
    });

    const itemReport = {};

    todayBills.forEach((bill) => {

        bill.rows.forEach((row) => {

            if (!row.item) return;

            const weight = Number(row.weight) || 0;

            if (!itemReport[row.item]) {
                itemReport[row.item] = 0;
            }

            itemReport[row.item] += weight;
        });

    });

    if (!currentUser) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-100">
                <div className="bg-white p-8 rounded-2xl shadow-xl w-96">

                    <h2 className="text-2xl font-bold mb-5 text-center">
                        Login
                    </h2>

                    <input
                        type="text"
                        placeholder="Enter Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full border p-3 rounded-xl mb-4"
                    />

                    <button
                        onClick={() => {

                            const user = username.toLowerCase().trim();

                            if (
                                user === "manishbhai" ||
                                user === "sandipbhai"
                            ) {
                                localStorage.setItem("currentUser", user);
                                setCurrentUser(user);
                            } else {
                                alert("Invalid Username");
                            }
                        }}
                        className="w-full bg-blue-600 text-white py-3 rounded-xl"
                    >
                        Login
                    </button>

                </div>
            </div>
        );
    }

    return (


        <div className="min-h-screen bg-slate-100 p-3 sm:p-4 md:p-6">
            <div className="max-w-7xl mx-auto">
                <div id="print-area">

                    {/* Header */}
                    <div className="bg-slate-900 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-xl mb-6 no-print">

                        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">

                            <div>
                                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white">
                                    બિલિંગ સોફ્ટવેર
                                </h1>

                                <p className="text-slate-400 mt-1 sm:mt-2 text-sm sm:text-base">
                                    Daily Billing Management
                                </p>
                            </div>

                            <button
                                onClick={() => setShowHistory(true)}
                                className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-xl font-semibold shadow-md transition-all duration-200"
                            >
                                📂 Saved Bills ({savedBills.length})
                            </button>
                            <button
                                onClick={() => setShowReport(true)}
                                className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl font-semibold"
                            >
                                📊 Reports
                            </button>

                            <button
                                onClick={() => {
                                    localStorage.removeItem("currentUser");
                                    setCurrentUser("");
                                }}
                                 className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl font-semibold"
                            >
                                Logout
                            </button>




                            <div className="bg-emerald-500 text-white px-3 py-1 sm:px-4 sm:py-2 rounded-xl font-semibold w-fit no-print">
                                LIVE
                            </div>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="bg-white rounded-3xl shadow-lg overflow-hidden">
                        {/* HEADER */}
                        <div className="p-6 border-b">
                            <h2 className="text-xl sm:text-2xl font-bold no-print">
                                બિલ વિગતો
                            </h2>
                        </div>

                        {/* ================= DESKTOP TABLE ================= */}
                        <div className="hidden md:block overflow-x-auto print:block">
                            <table className="w-full">

                                <thead className="bg-slate-50">
                                    <tr>
                                        <th className="text-left p-5">વસ્તુનું નામ</th>
                                        <th className="text-left p-5">વજન</th>
                                        <th className="text-left p-5">ભાવ</th>
                                        <th className="text-left p-5">રકમ</th>
                                        <th className="text-left p-5 no-print">કાઢો</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {rows.map((row, index) => (
                                        <tr key={index} className="border-t">


                                            <td className="p-4 relative">

                                                <div className="no-print">

                                                    <input
                                                        value={row.item}
                                                        onClick={() =>
                                                            setOpenDropdown(openDropdown === index ? null : index)
                                                        }
                                                        readOnly
                                                        className="w-full border p-3 rounded-xl"
                                                        placeholder="વસ્તુ પસંદ કરો"
                                                    />

                                                    {openDropdown === index && (
                                                        <div className="absolute z-[999] left-0 right-0 top-full mt-1 bg-white border rounded-xl shadow-lg max-h-40 overflow-y-auto">

                                                            {items.map((item) => (
                                                                <div
                                                                    key={item}
                                                                    onClick={() => selectItem(index, item)}
                                                                    className="p-2 hover:bg-gray-100 cursor-pointer"
                                                                >
                                                                    {item}
                                                                </div>
                                                            ))}

                                                        </div>
                                                    )}

                                                </div>

                                                <div className="hidden print:block">
                                                    {row.item}
                                                </div>

                                            </td>


                                            <td className="p-4">

                                                <div className="no-print">
                                                    <div className="flex gap-2">
                                                        <input
                                                            type="number"
                                                            value={row.weight}
                                                            onChange={(e) =>
                                                                handleChange(index, "weight", e.target.value)
                                                            }
                                                            className="w-full border p-3 rounded-xl text-center"
                                                        />

                                                        <select
                                                            value={row.unit}
                                                            onChange={(e) =>
                                                                handleChange(index, "unit", e.target.value)
                                                            }
                                                            className="border p-3 rounded-xl"
                                                        >
                                                            <option value="g">Gram</option>
                                                            <option value="kg">KG</option>
                                                            <option value="q">Quintal</option>
                                                            <option value="ton">Ton</option>
                                                        </select>
                                                    </div>
                                                </div>

                                                <div className="hidden print:block">
                                                    {row.weight} {row.unit}
                                                </div>

                                            </td>

                                            <td className="p-4">

                                                <div className="no-print">
                                                    <input
                                                        type="number"
                                                        value={row.rate}
                                                        onChange={(e) =>
                                                            handleChange(index, "rate", e.target.value)
                                                        }
                                                        className="w-full border p-3 rounded-xl text-center"
                                                    />
                                                </div>

                                                <div className="hidden print:block">
                                                    ₹{row.rate}
                                                </div>

                                            </td>

                                            <td className="p-4 font-bold">
                                                ₹{Number(row.amount)}
                                            </td>

                                            <td className="p-4 no-print">
                                                <button
                                                    onClick={() => deleteRow(index)}
                                                    className="bg-red-100 text-red-600 px-4 py-2 rounded-xl"
                                                >
                                                    ✕
                                                </button>
                                            </td>

                                        </tr>
                                    ))}
                                    {rows.length > 0 && (
                                        <tr className="hidden print:table-row font-bold border-t-2">
                                            <td colSpan="3" className="p-4 text-center">
                                                કુલ રકમ
                                            </td>

                                            <td className="p-4 text-right">
                                                ₹{Math.floor(totalAmount)}
                                            </td>

                                            <td className="no-print"></td>
                                        </tr>
                                    )}
                                </tbody>

                            </table>
                        </div>

                        {/* ================= MOBILE CARDS ================= */}
                        <div className="md:hidden space-y-4 p-3 sm:p-4">

                            {rows.map((row, index) => (
                                <div key={index} className="border rounded-xl p-4 shadow-sm no-print">

                                    {/* ITEM */}
                                    <div className="relative mb-2">

                                        <div className="flex justify-between items-center">
                                            <span>વસ્તુ</span>

                                            <input
                                                value={row.item}
                                                readOnly
                                                onClick={() =>
                                                    setOpenDropdown(openDropdown === index ? null : index)
                                                }
                                                className="border p-2 rounded-lg w-1/2 text-sm bg-white"
                                                placeholder="પસંદ કરો"
                                            />
                                        </div>

                                        {openDropdown === index && (
                                            <div className="absolute z-[9999] left-0 right-0 top-full no-print mt-1 bg-white border rounded-xl shadow-lg max-h-40 overflow-y-auto">
                                                {items.map((item) => (
                                                    <div
                                                        key={item}
                                                        onClick={() => selectItem(index, item)}
                                                        className="p-2 hover:bg-gray-100 cursor-pointer"
                                                    >
                                                        {item}
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                    </div>

                                    {/* WEIGHT */}
                                    {/* WEIGHT */}
                                    <div className="mb-2">
                                        <span className="block mb-1">વજન</span>

                                        <div className="flex gap-2">
                                            <input
                                                type="number"
                                                value={row.weight}
                                                onChange={(e) =>
                                                    handleChange(index, "weight", e.target.value)
                                                }
                                                className="border p-2 rounded-lg flex-1 text-right"
                                            />

                                            <select
                                                value={row.unit}
                                                onChange={(e) =>
                                                    handleChange(index, "unit", e.target.value)
                                                }
                                                className="border p-2 rounded-lg"
                                            >
                                                <option value="g">Gram</option>
                                                <option value="kg">KG</option>
                                                <option value="q">Quintal</option>
                                                <option value="ton">Ton</option>
                                            </select>
                                        </div>
                                    </div>

                                    {/* RATE */}
                                    <div className="flex justify-between mb-2">
                                        <span>ભાવ</span>
                                        <input
                                            type="number"
                                            value={row.rate}
                                            onChange={(e) => handleChange(index, "rate", e.target.value)}
                                            className="border p-2 rounded-lg w-1/2 text-right"
                                        />
                                    </div>

                                    {/* AMOUNT */}
                                    <div className="flex justify-between font-bold mb-3">
                                        <span>રકમ</span>
                                        <span>₹{Number(row.amount)}</span>
                                    </div>

                                    {/* DELETE */}
                                    <button
                                        onClick={() => deleteRow(index)}
                                        className="w-full bg-red-100 text-red-600 py-2 rounded-lg no-print"
                                    >
                                        કાઢો
                                    </button>

                                </div>
                            ))}

                        </div>

                        {/* ================= ADD BUTTON ================= */}
                        <div className="p-6 border-t no-print">
                            <button
                                onClick={addRow}
                                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold"
                            >
                                + નવી વસ્તુ ઉમેરો
                            </button>
                        </div>

                    </div>
                    {/* Total Section */}

                    <div className="bg-white rounded-3xl shadow-lg p-6 mt-6 no-print">

                        <div className="flex justify-between items-center mb-4 no-print">
                            <span className="text-lg sm:text-xl font-medium">
                                કુલ વજન
                            </span>

                            <span className="text-2xl font-bold">
                                {totalWeight.toFixed(2)} KG
                            </span>
                        </div>

                        <div className="flex justify-between items-center border-t pt-4 no-print">

                            <span className="text-lg sm:text-xl font-medium">
                                કુલ રકમ
                            </span>

                            <span className="text-2xl sm:text-4xl font-bold text-emerald-600">
                                ₹{Math.floor(totalAmount)}
                            </span>

                        </div>

                    </div>


                </div>

                {/* Buttons */}

                {/* Buttons */}

                <div className="flex justify-end gap-4 mt-6 no-print">

                    <button
                        onClick={handleSave}
                        className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-xl font-semibold"
                    >
                        💾 સાચવો
                    </button>

                    <button
                        onClick={handlePrint}
                        className="bg-slate-900 text-white px-8 py-4 rounded-xl"
                    >
                        🖨️ પ્રિન્ટ
                    </button>

                </div>

                {/* HISTORY MODAL */}

                {showHistory && (
                    <div className="fixed inset-0 bg-black/50 z-[999999] flex items-center justify-center p-4">

                        <div className="bg-white w-full max-w-3xl max-h-[80vh] overflow-y-auto rounded-2xl p-6">

                            <div className="flex justify-between items-center mb-4">

                                <h2 className="text-2xl font-bold">
                                    📂 Saved Bills
                                </h2>


                                <button
                                    onClick={() => setShowHistory(false)}
                                    className="bg-red-500 text-white px-4 py-2 rounded-lg"
                                >
                                    Close
                                </button>

                            </div>

                            {savedBills.length === 0 ? (

                                <p className="text-gray-500">
                                    No Bills Saved
                                </p>

                            ) : (

                                savedBills.map((bill) => (

                                    <div
                                        key={bill.id}
                                        className="border rounded-xl p-4 mb-3"
                                    >
                                        <p>
                                            <strong>Date:</strong>{" "}
                                            {new Date(bill.date).toLocaleString()}
                                        </p>

                                        <p>
                                            <strong>Weight:</strong>{" "}
                                            {bill.totalWeight.toFixed(2)} KG
                                        </p>

                                        <p>
                                            <strong>Amount:</strong>{" "}
                                            ₹{Math.floor(bill.totalAmount)}
                                        </p>


                                        <div className="flex gap-2 mt-3">

                                            <button
                                                onClick={() => setSelectedBill(bill)}
                                                className="bg-blue-600 text-white px-4 py-2 rounded-lg"
                                            >
                                                View Bill
                                            </button>

                                            <button
                                                onClick={() => deleteBill(bill.id)}
                                                className="bg-red-600 text-white px-4 py-2 rounded-lg"
                                            >
                                                Delete
                                            </button>

                                        </div>

                                    </div>

                                ))

                            )}

                        </div>

                    </div>
                )}

                {showReport && (
                    <div className="fixed inset-0 bg-black/50 z-[999999] flex items-center justify-center p-4">

                        <div className="bg-white w-full max-w-2xl rounded-2xl p-6">

                            <div className="flex justify-between items-center mb-4">

                                <h2 className="text-2xl font-bold">
                                    📊 Today's Item Report
                                </h2>

                                <button
                                    onClick={() => setShowReport(false)}
                                    className="bg-red-500 text-white px-4 py-2 rounded-lg"
                                >
                                    Close
                                </button>

                            </div>

                            {Object.keys(itemReport).length === 0 ? (

                                <p>No Data Today</p>

                            ) : (

                                Object.entries(itemReport).map(([item, weight]) => (

                                    <div
                                        key={item}
                                        className="flex justify-between border-b py-2"
                                    >
                                        <span>{item}</span>

                                        <span className="font-bold">
                                            {weight} KG
                                        </span>
                                    </div>

                                ))

                            )}

                        </div>

                    </div>
                )}
                {/* VIEW BILL MODAL */}

                {selectedBill && (
                    <div className="fixed inset-0 bg-black/60 z-[999999] flex items-center justify-center p-4">

                        <div className="bg-white w-full max-w-5xl max-h-[90vh] overflow-y-auto rounded-2xl p-6">

                            <div className="flex justify-between items-center mb-6">

                                <h2 className="text-2xl font-bold">
                                    Bill Details
                                </h2>

                                <button
                                    onClick={() => setSelectedBill(null)}
                                    className="bg-red-500 text-white px-4 py-2 rounded-lg"
                                >
                                    Close
                                </button>

                            </div>

                            <p className="mb-4">
                                <strong>Date:</strong>{" "}
                                {new Date(selectedBill.date).toLocaleString()}
                            </p>

                            <table className="w-full border">

                                <thead className="bg-gray-100">
                                    <tr>
                                        <th className="border p-3">વસ્તુ</th>
                                        <th className="border p-3">વજન</th>
                                        <th className="border p-3">યુનિટ</th>
                                        <th className="border p-3">ભાવ</th>
                                        <th className="border p-3">રકમ</th>
                                    </tr>
                                </thead>

                                <tbody>

                                    {selectedBill.rows.map((row, index) => (

                                        <tr key={index}>
                                            <td className="border p-3">
                                                {row.item}
                                            </td>

                                            <td className="border p-3">
                                                {row.weight}
                                            </td>

                                            <td className="border p-3">
                                                {row.unit}
                                            </td>

                                            <td className="border p-3">
                                                ₹{row.rate}
                                            </td>

                                            <td className="border p-3">
                                                ₹{Number(row.amount)}
                                            </td>
                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                            <div className="mt-6 text-right">

                                <p className="text-xl font-bold">
                                    Total Weight :
                                    {selectedBill.totalWeight.toFixed(2)} KG
                                </p>

                                <p className="text-2xl font-bold text-green-600">
                                    Total Amount :
                                    ₹{Math.floor(selectedBill.totalAmount)}
                                </p>

                            </div>

                        </div>

                    </div>
                )}
            </div>
        </div>
    );
}

export default Billing;