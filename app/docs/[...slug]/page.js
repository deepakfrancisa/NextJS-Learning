export const instant = false;

export default async function DocsPage({ params }) {
  const { slug } = await params;

  return (
    <div>
      <h1>Documentation</h1>

      <p>{slug.join(" / ")}</p>
    </div>
  );
}