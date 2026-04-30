from __future__ import annotations

import argparse
import csv
import json
from pathlib import Path
from typing import Any


def read_places(path: Path) -> list[dict[str, Any]]:
    with path.open("r", encoding="utf-8", newline="") as handle:
        return list(csv.DictReader(handle))


def places_to_geojson(rows: list[dict[str, Any]]) -> dict[str, Any]:
    features = []
    for row in rows:
        features.append(
            {
                "type": "Feature",
                "properties": {
                    "id": row["id"],
                    "label": row["label"],
                    "kind": row["kind"],
                    "side": row.get("side") or None,
                    "importance": int(row["importance"]),
                    "note": row.get("note") or "",
                },
                "geometry": {
                    "type": "Point",
                    "coordinates": [float(row["longitude"]), float(row["latitude"])],
                },
            }
        )
    return {"type": "FeatureCollection", "features": features}


def main() -> None:
    parser = argparse.ArgumentParser(description="Prepare Kidal 2023 geospatial source data.")
    parser.add_argument("--places", default="data/source/kidal_places.csv")
    parser.add_argument("--out", default="data/geojson/kidal_places.geojson")
    args = parser.parse_args()

    places_path = Path(args.places)
    output_path = Path(args.out)
    output_path.parent.mkdir(parents=True, exist_ok=True)

    geojson = places_to_geojson(read_places(places_path))
    output_path.write_text(json.dumps(geojson, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"Wrote {output_path}")


if __name__ == "__main__":
    main()
