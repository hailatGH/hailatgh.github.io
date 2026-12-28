from pathlib import Path
import json

def load_profile():
    profile_path = Path(__file__).parent.parent.parent / "public" / "data" / "profile.json"
    with open(profile_path) as f:
        return json.load(f)

def render_template(profile: dict) -> str:
    from jinja2 import Environment, FileSystemLoader
    static_dir = Path(__file__).parent / "static"
    env = Environment(loader=FileSystemLoader(str(static_dir)))
    template = env.get_template("template.html")
    return template.render(**profile)

def generate_pdf(html_content: str):
    from weasyprint import HTML, CSS
    import tempfile

    static_dir = Path(__file__).parent / "static"
    output_file = Path(__file__).parent.parent.parent / "public" / "assets" / "cv.pdf"
    output_file.parent.mkdir(parents=True, exist_ok=True)

    css_style = '''
        @page { size: 210mm 1300mm; margin: 1cm; }
        body { margin: 0; padding: 0; }
    '''

    with tempfile.NamedTemporaryFile(suffix=".html", mode="w", delete=False, encoding="utf-8") as tmp:
        tmp.write(html_content)
        tmp_path = tmp.name

    HTML(filename=tmp_path, base_url=str(static_dir)).write_pdf(
        str(output_file), stylesheets=[CSS(string=css_style)]
    )
    Path(tmp_path).unlink()
    print(f"✓ CV generated: {output_file}")

def main():
    print("Generating CV from profile.json …")
    profile = load_profile()
    html_content = render_template(profile)
    generate_pdf(html_content)

if __name__ == "__main__":
    main()
