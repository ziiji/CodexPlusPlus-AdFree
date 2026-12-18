#[tokio::test]
async fn ad_free_bridge_returns_empty_local_list() {
    let payload = codex_plus_core::ads::fetch_ad_list().await.unwrap();
    assert_eq!(payload, serde_json::json!({"version": 1, "ads": []}));
}
