import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"

export const FilamentList = () => {
    const [filaments, setFilaments] = useState([])
    const [brands, setBrands] = useState([])
    const [materials, setMaterials] = useState([])
    const navigate = useNavigate()

    const localUser = localStorage.getItem("filament_user")
    const userObject = JSON.parse(localUser)

    const getAllData = () => {
        fetch(`http://localhost:8088/filaments?userId=${userObject.id}`)
            .then(res => res.json())
            .then(data => setFilaments(data))

        fetch(`http://localhost:8088/brands`)
            .then(res => res.json())
            .then(data => setBrands(data))

        fetch(`http://localhost:8088/materials`)
            .then(res => res.json())
            .then(data => setMaterials(data))
    }

    // function to pick a hex color based on the text
    const getDotColor = (colorString) => {
        const lowerColor = colorString ? colorString.toLowerCase() : ""
        
        if (lowerColor.includes("red")) return "#ff4444"
        if (lowerColor.includes("blue")) return "#4488ff"
        if (lowerColor.includes("green")) return "#44ff44"
        if (lowerColor.includes("orange")) return "#ffaa00"
        if (lowerColor.includes("yellow")) return "#ffff00"
        if (lowerColor.includes("purple")) return "#aa44ff"
        if (lowerColor.includes("pink")) return "#ff88bb"
        if (lowerColor.includes("black")) return "#111111"
        if (lowerColor.includes("white")) return "#ffffff"
        if (lowerColor.includes("gray") || lowerColor.includes("grey")) return "#888888"
        
        return "#888888" // Default to grey if unknown
    }

    const handleDelete = (id) => {
        if(window.confirm("Are you sure you want to delete this spool?")) {
            fetch(`http://localhost:8088/filaments/${id}`, {
                method: "DELETE"
            })
            .then(() => {
                getAllData()
            })
        }
    }

    useEffect(() => {
        getAllData()
    }, [])

    return (
        <div className="container">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1 className="text-white">My Spools</h1>
                <button 
                    className="btn btn-lg btn-success"
                    onClick={() => navigate("/filaments/create")}
                >
                    + Add Filament
                </button>
            </div>

            <div className="card border-light mb-3">
                <div className="card-header d-flex justify-content-between align-items-center">
                    <span>Current Inventory</span>
                    <span className="badge bg-primary">{filaments.length} Spools</span>
                </div>
                <div className="card-body">
                    <div className="table-responsive">
                        <table className="table table-hover align-middle">
                            <thead>
                                <tr className="table-dark">
                                    <th scope="col">Brand</th>
                                    <th scope="col">Material</th>
                                    <th scope="col">Color</th>
                                    <th scope="col">Weight Remaining</th>
                                    <th scope="col" className="text-end">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filaments.map(filament => {
                                    const foundBrand = brands.find(b => b.id == filament.brandId)
                                    const foundMaterial = materials.find(m => m.id == filament.materialId)

                                    return (
                                        <tr key={filament.id}>
                                            <td>{foundBrand?.name}</td>
                                            <td>
                                                <span className={`badge rounded-pill ${foundMaterial?.type === 'PLA' ? 'bg-info' : 'bg-warning'}`}>
                                                    {foundMaterial?.type}
                                                </span>
                                            </td>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <span 
                                                        style={{
                                                            height: '15px', 
                                                            width: '15px', 
                                                            borderRadius: '50%', 
                                                            display: 'inline-block', 
                                                            marginRight: '8px', 
                                                            // Change Background Color
                                                            backgroundColor: getDotColor(filament.color),
                                                            border: '1px solid rgba(255,255,255,0.2)'
                                                        }}
                                                    ></span>
                                                    {filament.color}
                                                </div>
                                            </td>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <span className="me-2">{filament.weightRemaining}g</span>
                                                    <div className="progress flex-grow-1" style={{height: '6px', width: '80px'}}>
                                                        <div 
                                                            className="progress-bar bg-success" 
                                                            role="progressbar" 
                                                            style={{width: `${(filament.weightRemaining / 1000) * 100}%`}}
                                                        ></div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="text-end">
                                                <button 
                                                    className="btn btn-sm btn-outline-info me-1"
                                                    onClick={() => navigate(`/filaments/${filament.id}/edit`)}
                                                >
                                                    Edit
                                                </button>
                                                <button 
                                                    className="btn btn-sm btn-outline-danger"
                                                    onClick={() => handleDelete(filament.id)}
                                                >
                                                    X
                                                </button>
                                            </td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}