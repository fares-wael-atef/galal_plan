import streamlit as st
import streamlit.components.v1 as components
from pathlib import Path

# ── Page config ──────────────────────────
st.set_page_config(
    page_title="Galal Plan – Meal Alternatives",
    page_icon="🏋️",
    layout="wide",
    initial_sidebar_state="collapsed",
)

# ── Hide ALL Streamlit chrome ─────────────
st.markdown("""
<style>
  #MainMenu          { display: none !important; }
  .stAppDeployButton { display: none !important; }
  footer             { display: none !important; }
  header             { display: none !important; }
  [data-testid="stToolbar"]    { display: none !important; }
  [data-testid="stSidebar"]    { display: none !important; }
  [data-testid="collapsedControl"] { display: none !important; }
  .block-container   { padding: 0 !important; max-width: 100% !important; }
  .stApp             { margin: 0 !important; padding: 0 !important; }
  iframe             { border: none !important; display: block; }
</style>
""", unsafe_allow_html=True)


# ── Read source files ─────────────────────
def read(path: str) -> str:
    return Path(path).read_text(encoding="utf-8")


css     = read("css/style.css")
data_js = read("js/data.js")
app_js  = read("js/app.js")
html    = read("index.html")


# ── Inline CSS + JS into HTML ─────────────
# Replace <link> with <style>
html = html.replace(
    '<link rel="stylesheet" href="css/style.css" />',
    f"<style>\n{css}\n</style>"
)
# Replace <script src="..."> with inline scripts
html = html.replace(
    '<script src="js/data.js"></script>',
    f"<script>\n{data_js}\n</script>"
)
html = html.replace(
    '<script src="js/app.js"></script>',
    f"<script>\n{app_js}\n</script>"
)

# ── Inject auto-resize script ─────────────
# Sends the document height to Streamlit so the iframe grows dynamically
resize_script = """
<script>
  (function resizeIframe() {
    function sendHeight() {
      const h = Math.max(
        document.body.scrollHeight,
        document.documentElement.scrollHeight
      );
      window.parent.postMessage({ type: 'streamlit:setFrameHeight', height: h }, '*');
    }
    // Send on load
    window.addEventListener('load', sendHeight);
    // Observe DOM changes (e.g. cards appearing)
    const obs = new MutationObserver(sendHeight);
    obs.observe(document.body, { childList: true, subtree: true, attributes: true });
    // Also send every second as fallback
    setInterval(sendHeight, 1000);
  })();
</script>
"""
html = html.replace("</body>", resize_script + "\n</body>")


# ── Render ────────────────────────────────
# Use a very tall initial height; the resize script adjusts it automatically
components.html(html, height=4000, scrolling=False)
