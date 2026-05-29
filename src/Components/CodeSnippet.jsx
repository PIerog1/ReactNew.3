function CodeSnippet( { title,language} ) {
    const code = 'function Hello() { console.log("Hello World");}';
    return (
        <>
        <div className="snippet-header">
            <h2 className="snippet-title">{title}</h2>
            <span className="snippet-language">{language}</span>
        </div>
        <pre className="code-block">
            <code>{code}</code>
        </pre>
        </>
    );
}
export default CodeSnippet;