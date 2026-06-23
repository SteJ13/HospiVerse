import Papa from "papaparse";

export default function CSVUploader({
    onDataLoaded,
}) {
    const handleFileUpload = (event) => {
        const file = event.target.files[0];

        if (!file) return;

        Papa.parse(file, {
            header: true,
            skipEmptyLines: true,

            complete: (results) => {
                const formattedData =
                    results.data.map((row) => ({
                        name: row.Hospital,
                        city: row.City,
                        beds: Number(row.TotalBeds),
                        occupied: Number(row.OccupiedBeds),
                    }));

                onDataLoaded(formattedData);
            },
        });
    };

    return (
        <label
            className="
        cursor-pointer
        px-4
        py-2
        rounded-xl
        bg-slate-800
        hover:bg-slate-700
        transition
      "
        >
            Upload CSV Dataset

            <input
                type="file"
                accept=".csv"
                onChange={handleFileUpload}
                className="hidden"
            />
        </label>
    );
}