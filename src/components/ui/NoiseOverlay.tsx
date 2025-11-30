export default function NoiseOverlay() {
    return (
        <div
            style={{
                position: "fixed",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                pointerEvents: "none",
                zIndex: 9999,
                opacity: 0.03,
                backgroundImage: `url("data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADIAAAAyBAMAAADsEZWCAAAAGFBMVEUAAAA5OTkAAABMTExERERmZmYzMzMyMjJ4D30OAAAACHRSTlMAMwA1MzMzM7O0s14AAABJSURBVDjLY2AYBaNgKL7uQCODAiMDw617D/5D2QwKDAz3HjA8ePBgAIr5H8oGkYwKDAwP7j8Aip9/8B/KZlBgYLj3gOHBgwf/AQD9yR55+29BCAAAAABJRU5ErkJggg==")`,
                backgroundRepeat: "repeat",
            }}
        />
    );
}
