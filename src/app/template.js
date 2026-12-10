import Gate from "@/components/Gate";

// Re-created on every navigation: the gate swings open and the page steps forward.
export default function Template({ children }) {
  return (
    <>
      <Gate />
      <div className="page-enter">{children}</div>
    </>
  );
}
