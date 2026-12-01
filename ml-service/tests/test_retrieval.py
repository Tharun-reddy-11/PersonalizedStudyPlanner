from app.retrieval import notes
def test_notes_are_grounded():
    result=notes("linear regression")
    assert result["sources"] and result["sections"]
