export default function DownloadSampleButton() {
    return (
        <a
            href="/data/hospital-data.csv"
            download
            className="
        inline-flex
        items-center
        px-4
        py-2
        rounded-xl
        bg-cyan-600
        hover:bg-cyan-700
        text-white
        transition
      "
        >
            Download Sample Dataset
        </a>
    );
}