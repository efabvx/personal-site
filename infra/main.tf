# efabvx.com の公開の設定（GitHub Pages）。
#
# 今の設定をそのまま書いてある。画面で変えずに、ここを直して反映する。
#   terraform init     初めて使うときだけ
#   terraform plan     今の設定との違いを見る
#   terraform apply    反映する
# DNS（お名前.com）は対象にしていない。

terraform {
  required_version = ">= 1.8"

  required_providers {
    github = {
      source  = "integrations/github"
      version = "~> 6.13"
    }
  }
}

# 権限は `GITHUB_TOKEN` か `gh auth login` の物を使う。ファイルには書かない。
provider "github" {
  owner = "efabvx"
}

# `efabvx.com` の全部のページ。QiitaReader の紹介ページは `docs/qiita-reader/` に入る。
resource "github_repository_pages" "site" {
  repository     = "personal-site"
  build_type     = "legacy"
  cname          = "efabvx.com"
  https_enforced = true

  source {
    branch = "main"
    path   = "/docs"
  }
}

# もう公開しているので、作り直さずに今の設定を取り込む。
import {
  to = github_repository_pages.site
  id = "personal-site"
}

output "qiita_reader_page" {
  description = "QiitaReader の紹介ページ"
  value       = "https://${github_repository_pages.site.cname}/qiita-reader/"
}
