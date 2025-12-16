import { useState, useEffect } from "react"
import { useNavigate, useParams } from "react-router-dom"

export const FilamentForm = () => {
    const [filament, setFilament] = useState({
        brandId: 0,
        materialId: 0,
        color: "",
        weightRemaining: 1000
    })
    const [brands, setBrands] = useState([])
    const [materials, setMaterials] = useState([])

    const { filamentId } = useParams() 
    const navigate = useNavigate()

    useEffect(() => {
        fetch("http://localhost:8088/brands").then(res => res.json()).then(setBrands)
        fetch("http://localhost:8088/materials").then(res => res.json()).then(setMaterials)

        if (filamentId) {
            fetch(`http://localhost:8088/filaments/${filamentId}`)
                .then(res => res.json())
                .then((data) => {
                    setFilament(data)
                })
        }
    }, [filamentId])

    const handleSave = (event) => {
        event.preventDefault()

        if (filament.brandId === 0 || filament.materialId === 0) {
            window.alert("Please select a brand and material")
            return
        }

        const localUser = localStorage.getItem("filament_user")
        const userObject = JSON.parse(localUser)

        const spoolToSend = {
            userId: userObject.id,
            brandId: parseInt(filament.brandId),
            materialId: parseInt(filament.materialId),
            color: filament.color,
            weightRemaining: parseInt(filament.weightRemaining)
        }

        if (filamentId) {
            fetch(`http://localhost:8088/filaments/${filamentId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(spoolToSend)
            })
            .then(() => navigate("/"))
        } else {
            fetch("http://localhost:8088/filaments", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(spoolToSend)
            })
            .then(() => navigate("/"))
        }
    }

    const updateState = (evt) => {
        const copy = { ...filament }
        
        if (evt.target.name === "brandId" || evt.target.name === "materialId") {
            copy[evt.target.name] = evt.target.value
        } else if (evt.target.name === "weightRemaining") {
             copy[evt.target.name] = parseInt(evt.target.value) || 0
        } else {
            copy[evt.target.name] = evt.target.value
        }
        
        setFilament(copy)
    }

    return (
        <div className="container mt-5" style={{maxWidth: "800px"}}>
            <div className="card border-primary mb-3 shadow">
                <div className="card-header text-white bg-primary">
                    {filamentId ? "Edit Filament" : "Add New Filament"}
                </div>
                <div className="card-body">
                    <form>
                        <div className="form-group mb-4">
                            <label className="form-label text-primary fw-bold">Brand</label>
                            <select 
                                className="form-select"
                                name="brandId"
                                onChange={updateState}
                                value={filament.brandId}
                            >
                                <option value="0">Select a Brand...</option>
                                {brands.map(brand => (
                                    <option key={brand.id} value={brand.id}>{brand.name}</option>
                                ))}
                            </select>
                        </div>

                        <div className="form-group mb-4">
                            <label className="form-label text-primary fw-bold">Material Type</label>
                            <div className="d-flex gap-4">
                                {materials.map(material => (
                                    <div className="form-check" key={material.id}>
                                        <input 
                                            className="form-check-input" 
                                            type="radio" 
                                            name="materialId"
                                            id={`material-${material.id}`}
                                            value={material.id}
                                            onChange={updateState}
                                            // Fix: Use == instead of === so "1" equals 1
                                            checked={filament.materialId == material.id}
                                        />
                                        <label className="form-check-label" htmlFor={`material-${material.id}`}>
                                            {material.type}
                                        </label>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="form-group mb-4">
                            <label className="form-label text-primary fw-bold">Color</label>
                            <input 
                                type="text" 
                                className="form-control"
                                name="color"
                                placeholder="e.g. Matte Green"
                                value={filament.color}
                                onChange={updateState}
                            />
                        </div>

                        <div className="form-group mb-4">
                            <label className="form-label text-primary fw-bold">Weight Remaining (grams)</label>
                            <input 
                                type="number" 
                                className="form-control"
                                name="weightRemaining"
                                value={filament.weightRemaining}
                                onChange={updateState}
                            />
                        </div>

                        <div className="d-flex justify-content-between mt-5">
                            <button 
                                className="btn btn-outline-light"
                                onClick={(e) => {
                                    e.preventDefault()
                                    navigate("/")
                                }}
                            >
                                Cancel
                            </button>
                            <button 
                                className="btn btn-primary btn-lg"
                                onClick={handleSave}
                            >
                                {filamentId ? "Update Spool" : "Save Spool"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}