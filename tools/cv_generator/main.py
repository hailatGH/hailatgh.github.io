from pathlib import Path
from datetime import datetime
import json


def load_profile():
    profile_path = Path(__file__).parent.parent.parent / "public" / "data" / "profile.json"
    with open(profile_path) as f:
        return json.load(f)


def render_template(profile: dict) -> str:
    try:
        from jinja2 import Environment, FileSystemLoader
        static_dir = Path(__file__).parent / "static"
        env = Environment(loader=FileSystemLoader(str(static_dir)))
        template = env.get_template("template.html")
        return template.render(**profile)
    except ImportError:
        raise RuntimeError("jinja2 not installed. Run: pip install jinja2")


def generate_pdf(html_content: str):
    try:
        from weasyprint import HTML, CSS
        import tempfile

        now = datetime.now()
        filename = f"{now.strftime('%B').upper()}_{now.strftime('%d')}_{now.strftime('%Y')}_CV.pdf"

        asset_dir = Path(__file__).parent.parent.parent / "assets"
        output_file = asset_dir / filename
        latest_output_file = asset_dir / "latest_CV.pdf"

        css_style = '''
            @page { size: 210mm 1300mm; margin: 1cm; }
            body { margin: 0; padding: 0; }
        '''

        with tempfile.NamedTemporaryFile(suffix=".html", mode="w", delete=False) as tmp:
            tmp.write(html_content)
            tmp_path = tmp.name

        HTML(filename=tmp_path).write_pdf(str(output_file), stylesheets=[CSS(string=css_style)])
        HTML(filename=tmp_path).write_pdf(str(latest_output_file), stylesheets=[CSS(string=css_style)])

        Path(tmp_path).unlink()
        print(f"✓ PDF generated: {output_file}")
        print(f"✓ Latest PDF updated: {latest_output_file}")

    except ImportError:
        raise RuntimeError("weasyprint not installed.")


def main():
    print("=" * 60)
    print("CV PDF Generator — reading from profile.json")
    print("=" * 60)
    profile = load_profile()
    html_content = render_template(profile)
    generate_pdf(html_content)
    print("Done!")


if __name__ == "__main__":
    main()
