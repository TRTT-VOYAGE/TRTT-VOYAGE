import unittest
from pathlib import Path
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
THEME = ROOT / "blogger" / "TRTT-Voyage-Blogger-Theme.xml"

class BloggerDarkModeTests(unittest.TestCase):
    def test_theme_xml_is_well_formed(self):
        ET.parse(THEME)

    def test_automatic_dark_mode_respects_system_preference(self):
        source = THEME.read_text(encoding="utf-8")
        self.assertIn("@media (prefers-color-scheme: dark)", source)
        self.assertIn("DR-DK SOVEREIGN AI OS — automatic system dark mode", source)
        self.assertIn("#090909", source)
        self.assertIn("#d6a542", source)

if __name__ == "__main__":
    unittest.main()
