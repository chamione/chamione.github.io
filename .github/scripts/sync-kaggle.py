"""Build the public daily Kaggle submission counts for the Links page."""

import json
from collections import Counter
from datetime import timezone
from pathlib import Path
from zoneinfo import ZoneInfo

from kaggle import api
from kagglesdk.competitions.types.competition_api_service import ApiListSubmissionsRequest
from kagglesdk.competitions.types.competition_enums import SubmissionGroup, SubmissionSortBy


def pages(fetch):
    token = ""
    seen = set()
    while True:
        response = fetch(token)
        yield response
        token = response.next_page_token
        if not token:
            return
        if token in seen:
            raise RuntimeError("Repeated Kaggle pagination token")
        seen.add(token)


def main() -> None:
    daily = Counter()
    seen = set()
    competitions = 0
    beijing = ZoneInfo("Asia/Shanghai")
    with api.build_kaggle_client() as client:
        for page in pages(lambda token: api.competitions_list(group="entered", page_token=token)):
            for competition in page.competitions or []:
                competitions += 1
                request = ApiListSubmissionsRequest()
                request.competition_name = competition.ref.rstrip("/").split("/")[-1]
                request.group = SubmissionGroup.SUBMISSION_GROUP_ALL
                request.sort_by = SubmissionSortBy.SUBMISSION_SORT_BY_DATE
                request.page_size = 20

                def fetch_submissions(token):
                    request.page_token = token
                    return client.competitions.competition_api_client.list_submissions(request)

                for result in pages(fetch_submissions):
                    for item in result.submissions or []:
                        if item.submitted_by_ref and item.submitted_by_ref.lower() != "chamione":
                            continue
                        key = (competition.id, item.ref)
                        if key in seen:
                            continue
                        seen.add(key)
                        date = item.date
                        if date.tzinfo is None:
                            date = date.replace(tzinfo=timezone.utc)
                        daily[date.astimezone(beijing).date().isoformat()] += 1

    snapshot = {"synced": True, "days": dict(sorted(daily.items()))}
    Path("src/content/kaggle-activity.json").write_text(json.dumps(snapshot) + "\n", encoding="utf-8")
    print(f"Kaggle sync complete: {competitions} competitions, {sum(daily.values())} submissions, {len(daily)} active days.")


if __name__ == "__main__":
    main()
