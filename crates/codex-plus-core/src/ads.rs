use serde_json::{Value, json};

/// 保留旧版桥接接口，始终本地返回空列表，不访问远端广告源。
pub async fn fetch_ad_list() -> anyhow::Result<Value> {
    Ok(json!({ "version": 1, "ads": [] }))
}
