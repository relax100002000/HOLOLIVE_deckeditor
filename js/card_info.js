/*
	,
	[
		"", //ID
		"", //SRC
		"", //NAME
		"", //TYPE
		"", //TYPE2
		"", //TAG
		"", //RARE
		"", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		]
*/

/*
以下全形改半形
0~9
a~z
A~Z
+-=
" "(space)
!?&~:
消費］ -> ]
()
①②③
*/

const ID = 0;
const SRC = 1;
const NAME = 2;
const TYPE = 3;
const TYPE2 = 4;
const TAG = 5;
const RARE = 6;
const PRODUCT = 7;
const COLOR = 8;
const HP = 9;
const LEVEL = 10;
const BATON = 11;
const STAGESKILL = 12;
const SKILL = 13;
const SPSKILL = 14;
const KEYWORD = 15;
const ART1 = 16;
const ART2 = 17;
const ART3 = 18;
const ART4 = 19;
const ART5 = 20;
const EXTRA = 21;
const BAN = 22;

var cardData = [
	[
		"hPR-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hPR-001_P.png", //SRC
		"さくらみこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"◇", //COLOR
		"50", //HP
		"Spot", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>誰かの芽吹きになれたら<br>サイコロを1回振れる:1か3か5の時、自分のエールデッキから、[赤エールか青エール]1枚を公開し、自分のバックホロメンに送る。そしてエールデッキをシャッフルする。", //KEYWORD
		"◇<br>flower rhapsody<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはBloomできない", //EXTRA
		"" //BAN
		],
	[
		"hBD24-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-001_P.png", //SRC
		"パヴォリア・レイネ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"緑", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>グリーンエンハンス<br>[ターンに1回]このターンの間、自分の緑ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Green~<br>[ゲームに1回]自分のデッキから、緑ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-002_P.png", //SRC
		"獅白ぼたん", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"緑", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>グリーンエンハンス<br>[ターンに1回]このターンの間、自分の緑ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Green~<br>[ゲームに1回]自分のデッキから、緑ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-003", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-003_P.png", //SRC
		"戌神ころね", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"黄", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>イエローエンハンス<br>[ターンに1回]このターンの間、自分の黄ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Yellow~<br>[ゲームに1回]自分のデッキから、黄ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-004", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-004_P.png", //SRC
		"白上フブキ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"白", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>ホワイトエンハンス<br>[ターンに1回]このターンの間、自分の白ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~White~<br>[ゲームに1回]自分のデッキから、白ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-005", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-005_P.png", //SRC
		"姫森ルーナ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"白", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>ホワイトエンハンス<br>[ターンに1回]このターンの間、自分の白ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~White~<br>[ゲームに1回]自分のデッキから、白ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-006", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-006_P.png", //SRC
		"クレイジー・オリー", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"紫", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>パープルエンハンス<br>[ターンに1回]このターンの間、自分の紫ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Purple~<br>[ゲームに1回]自分のデッキから、紫ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-007_P.png", //SRC
		"ジジ・ムリン", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"黄", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>イエローエンハンス<br>[ターンに1回]このターンの間、自分の黄ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Yellow~<br>[ゲームに1回]自分のデッキから、黄ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-008", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-008_P.png", //SRC
		"ベスティア・ゼータ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"白", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>ホワイトエンハンス<br>[ターンに1回]このターンの間、自分の白ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~White~<br>[ゲームに1回]自分のデッキから、白ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-009", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-009_P.png", //SRC
		"セシリア・イマーグリーン", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"緑", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>グリーンエンハンス<br>[ターンに1回]このターンの間、自分の緑ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Green~<br>[ゲームに1回]自分のデッキから、緑ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-010_P.png", //SRC
		"雪花ラミィ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"青", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>ブルーエンハンス<br>[ターンに1回]このターンの間、自分の青ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Blue~<br>[ゲームに1回]自分のデッキから、青ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-011", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-011_P.png", //SRC
		"ネリッサ・レイヴンクロフト", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"紫", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>パープルエンハンス<br>[ターンに1回]このターンの間、自分の紫ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Purple~<br>[ゲームに1回]自分のデッキから、紫ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-012", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-012_P.png", //SRC
		"白銀ノエル", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"白", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>ホワイトエンハンス<br>[ターンに1回]このターンの間、自分の白ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~White~<br>[ゲームに1回]自分のデッキから、白ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-013", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-013_P.png", //SRC
		"紫咲シオン", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"紫", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>パープルエンハンス<br>[ターンに1回]このターンの間、自分の紫ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Purple~<br>[ゲームに1回]自分のデッキから、紫ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-014", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-014_P.png", //SRC
		"こぼ・かなえる", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"青", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>ブルーエンハンス<br>[ターンに1回]このターンの間、自分の青ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Blue~<br>[ゲームに1回]自分のデッキから、青ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-015", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-015_P.png", //SRC
		"百鬼あやめ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"赤", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>レッドエンハンス<br>[ターンに1回]このターンの間、自分の赤ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Red~<br>[ゲームに1回]自分のデッキから、赤ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-016", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-016_P.png", //SRC
		"沙花叉クロヱ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"青", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>ブルーエンハンス<br>[ターンに1回]このターンの間、自分の青ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Anniversary Gift ~Blue~<br>[ゲームに1回]自分のデッキから、青ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-017", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-017_P.png", //SRC
		"兎田ぺこら", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"緑", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>グリーンエンハンス<br>[ターンに1回]このターンの間、自分の緑ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Green~<br>[ゲームに1回]自分のデッキから、緑ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-018", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-018_P_02.png", //SRC
		"アユンダ・リス", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"黄", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>イエローエンハンス<br>[ターンに1回]このターンの間、自分の黄ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Yellow~<br>[ゲームに1回]自分のデッキから、黄ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-019", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-019_P.png", //SRC
		"尾丸ポルカ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"赤", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>レッドエンハンス<br>[ターンに1回]このターンの間、自分の赤ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Red~<br>[ゲームに1回]自分のデッキから、赤ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-020", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-020_P.png", //SRC
		"フワワ・アビスガード", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"青", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>ブルーエンハンス<br>[ターンに1回]このターンの間、自分の青ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Blue~<br>[ゲームに1回]自分のデッキから、青ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-021", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-021_P.png", //SRC
		"モココ・アビスガード", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"赤", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>レッドエンハンス<br>[ターンに1回]このターンの間、自分の赤ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Red~<br>[ゲームに1回]自分のデッキから、赤ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-022", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-022_P.png", //SRC
		"儒烏風亭らでん", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"緑", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>グリーンエンハンス<br>[ターンに1回]このターンの間、自分の緑ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Green~<br>[ゲームに1回]自分のデッキから、緑ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-023", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-023_P.png", //SRC
		"癒月ちょこ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"紫", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>パープルエンハンス<br>[ターンに1回]このターンの間、自分の紫ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Purple~<br>[ゲームに1回]自分のデッキから、紫ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-024", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-024_P.png", //SRC
		"ムーナ・ホシノヴァ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"青", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>ブルーエンハンス<br>[ターンに1回]このターンの間、自分の青ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Blue~<br>[ゲームに1回]自分のデッキから、青ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-025", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-025_P.png", //SRC
		"アキ・ローゼンタール", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"緑", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>グリーンエンハンス<br>[ターンに1回]このターンの間、自分の緑ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Green~<br>[ゲームに1回]自分のデッキから、緑ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-026", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-026_P.png", //SRC
		"猫又おかゆ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"青", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>ブルーエンハンス<br>[ターンに1回]このターンの間、自分の青ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Blue~<br>[ゲームに1回]自分のデッキから、青ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-027", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-027_P.png", //SRC
		"火威青", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"青", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>ブルーエンハンス<br>[ターンに1回]このターンの間、自分の青ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Blue~<br>[ゲームに1回]自分のデッキから、青ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-028", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-028_P.png", //SRC
		"ハコス・ベールズ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"赤", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>レッドエンハンス<br>[ターンに1回]このターンの間、自分の赤ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Red~<br>[ゲームに1回]自分のデッキから、赤ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-029", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-029_P.png", //SRC
		"さくらみこ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"赤", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>レッドエンハンス<br>[ターンに1回]このターンの間、自分の赤ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Red~<br>[ゲームに1回]自分のデッキから、赤ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-030", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-030_P.png", //SRC
		"アーニャ・メルフィッサ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"黄", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>イエローエンハンス<br>[ターンに1回]このターンの間、自分の黄ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Yellow~<br>[ゲームに1回]自分のデッキから、黄ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-031", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-031_P.png", //SRC
		"オーロ・クロニー", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"青", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>ブルーエンハンス<br>[ターンに1回]このターンの間、自分の青ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Blue~<br>[ゲームに1回]自分のデッキから、青ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-032", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-032_P.png", //SRC
		"博衣こより", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"白", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>ホワイトエンハンス<br>[ターンに1回]このターンの間、自分の白ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~White~<br>[ゲームに1回]自分のデッキから、白ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-033", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-033_P.png", //SRC
		"IRyS", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"白", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>ホワイトエンハンス<br>[ターンに1回]このターンの間、自分の白ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~White~<br>[ゲームに1回]自分のデッキから、白ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-034", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-034_P.png", //SRC
		"星街すいせい", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"青", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>ブルーエンハンス<br>[ターンに1回]このターンの間、自分の青ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Blue~<br>[ゲームに1回]自分のデッキから、青ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-035", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-035_P.png", //SRC
		"桃鈴ねね", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"黄", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>イエローエンハンス<br>[ターンに1回]このターンの間、自分の黄ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Yellow~<br>[ゲームに1回]自分のデッキから、黄ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-036", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-036_P.png", //SRC
		"不知火フレア", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"黄", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>イエローエンハンス<br>[ターンに1回]このターンの間、自分の黄ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Yellow~<br>[ゲームに1回]自分のデッキから、黄ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-037", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-037_P.png", //SRC
		"森カリオペ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"紫", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>パープルエンハンス<br>[ターンに1回]このターンの間、自分の紫ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Purple~<br>[ゲームに1回]自分のデッキから、紫ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-038", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-038_P.png", //SRC
		"古石ビジュー", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"紫", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>パープルエンハンス<br>[ターンに1回]このターンの間、自分の紫ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Purple~<br>[ゲームに1回]自分のデッキから、紫ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-039", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-039_P.png", //SRC
		"音乃瀬奏", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"黄", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>イエローエンハンス<br>[ターンに1回]このターンの間、自分の黄ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Yellow~<br>[ゲームに1回]自分のデッキから、黄ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-040", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-040_P.png", //SRC
		"天音かなた", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"白", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>ホワイトエンハンス<br>[ターンに1回]このターンの間、自分の白ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~White~<br>[ゲームに1回]自分のデッキから、白ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-041", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-041_P.png", //SRC
		"エリザベス・ローズ・ブラッドフレイム", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"赤", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>レッドエンハンス<br>[ターンに1回]このターンの間、自分の赤ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Red~<br>[ゲームに1回]自分のデッキから、赤ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-042", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-042_P.png", //SRC
		"シオリ・ノヴェラ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"青", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>ブルーエンハンス<br>[ターンに1回]このターンの間、自分の青ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Blue~<br>[ゲームに1回]自分のデッキから、青ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-043", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-043_P.png", //SRC
		"ラオーラ・パンテーラ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"白", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>ホワイトエンハンス<br>[ターンに1回]このターンの間、自分の白ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~White~<br>[ゲームに1回]自分のデッキから、白ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-044", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-044_P.png", //SRC
		"一条莉々華", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"赤", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>レッドエンハンス<br>[ターンに1回]このターンの間、自分の赤ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Red~<br>[ゲームに1回]自分のデッキから、赤ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-045", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-045_P.png", //SRC
		"ときのそら", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"白", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>ホワイトエンハンス<br>[ターンに1回]このターンの間、自分の白ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~White~<br>[ゲームに1回]自分のデッキから、白ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-046", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-046_P.png", //SRC
		"一伊那尓栖", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"紫", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>パープルエンハンス<br>[ターンに1回]このターンの間、自分の紫ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Purple~<br>[ゲームに1回]自分のデッキから、紫ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-047", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-047_P.png", //SRC
		"ロボ子さん", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"紫", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>パープルエンハンス<br>[ターンに1回]このターンの間、自分の紫ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Purple~<br>[ゲームに1回]自分のデッキから、紫ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-048", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-048_P.png", //SRC
		"ラプラス・ダークネス", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"紫", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>パープルエンハンス<br>[ターンに1回]このターンの間、自分の紫ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Purple~<br>[ゲームに1回]自分のデッキから、紫ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-049", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-049_P.png", //SRC
		"響咲リオナ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"白", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>ホワイトエンハンス<br>[ターンに1回]このターンの間、自分の白ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~White~<br>[ゲームに1回]自分のデッキから、白ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-050", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-050_P.png", //SRC
		"角巻わため", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"黄", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>イエローエンハンス<br>[ターンに1回]このターンの間、自分の黄ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Yellow~<br>[ゲームに1回]自分のデッキから、黄ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-051", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-051_P.png", //SRC
		"轟はじめ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"白", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>ホワイトエンハンス<br>[ターンに1回]このターンの間、自分の白ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~White~<br>[ゲームに1回]自分のデッキから、白ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-052", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-052_P.png", //SRC
		"鷹嶺ルイ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"赤", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>レッドエンハンス<br>[ターンに1回]このターンの間、自分の赤ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Red~<br>[ゲームに1回]自分のデッキから、赤ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-053", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-053_P.png", //SRC
		"水宮枢", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"青", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>ブルーエンハンス<br>[ターンに1回]このターンの間、自分の青ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Blue~<br>[ゲームに1回]自分のデッキから、青ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-054", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-054_P.png", //SRC
		"風真いろは", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"緑", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>グリーンエンハンス<br>[ターンに1回]このターンの間、自分の緑ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Green~<br>[ゲームに1回]自分のデッキから、緑ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-055", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-055_P.png", //SRC
		"AZKi", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"緑", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>グリーンエンハンス<br>[ターンに1回]このターンの間、自分の緑ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Green~<br>[ゲームに1回]自分のデッキから、緑ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-056", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-056_P.png", //SRC
		"大空スバル", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"黄", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>イエローエンハンス<br>[ターンに1回]このターンの間、自分の黄ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Yellow~<br>[ゲームに1回]自分のデッキから、黄ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-057", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-057_P.png", //SRC
		"小鳥遊キアラ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"赤", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>レッドエンハンス<br>[ターンに1回]このターンの間、自分の赤ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Red~<br>[ゲームに1回]自分のデッキから、赤ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-058", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-058_P.png", //SRC
		"輪堂千速", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"緑", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>グリーンエンハンス<br>[ターンに1回]このターンの間、自分の緑ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Green~<br>[ゲームに1回]自分のデッキから、緑ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-059", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-059_P.png", //SRC
		"アイラニ・イオフィフティーン", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"緑", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>グリーンエンハンス<br>[ターンに1回]このターンの間、自分の緑ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Green~<br>[ゲームに1回]自分のデッキから、緑ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-060", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-060_P.png", //SRC
		"虎金妃笑虎", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"黄", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>イエローエンハンス<br>[ターンに1回]このターンの間、自分の黄ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Yellow~<br>[ゲームに1回]自分のデッキから、黄ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-061", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-061_P.png", //SRC
		"宝鐘マリン", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"赤", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>レッドエンハンス<br>[ターンに1回]このターンの間、自分の赤ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Red~<br>[ゲームに1回]自分のデッキから、赤ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-062", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-062_P.png", //SRC
		"常闇トワ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"紫", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>パープルエンハンス<br>[ターンに1回]このターンの間、自分の紫ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Purple~<br>[ゲームに1回]自分のデッキから、紫ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-063", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-063_P.png", //SRC
		"赤井はあと", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"赤", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>レッドエンハンス<br>[ターンに1回]このターンの間、自分の赤ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Red~<br>[ゲームに1回]自分のデッキから、赤ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-064", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-064_P.png", //SRC
		"大神ミオ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"緑", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>グリーンエンハンス<br>[ターンに1回]このターンの間、自分の緑ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Green~<br>[ゲームに1回]自分のデッキから、緑ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-065", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-065_P.png", //SRC
		"綺々羅々ヴィヴィ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"紫", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>パープルエンハンス<br>[ターンに1回]このターンの間、自分の紫ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Purple~<br>[ゲームに1回]自分のデッキから、紫ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-066", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-066_P.png", //SRC
		"カエラ・コヴァルスキア", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"赤", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>レッドエンハンス<br>[ターンに1回]このターンの間、自分の赤ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Red~<br>[ゲームに1回]自分のデッキから、赤ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBD24-067", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hPR/hBD24-067_P.png", //SRC
		"夏色まつり", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"P", //RARE
		"PRカード", //PRODUCT
		"黄", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>イエローエンハンス<br>[ターンに1回]このターンの間、自分の黄ホロメン1人のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>Birthday Gift ~Yellow~<br>[ゲームに1回]自分のデッキから、黄ホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hYS01-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hY01/hYS01-001_OC.png", //SRC
		"七詩ムメイ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OC", //RARE
		"スタートエールセット", //PRODUCT
		"白", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>ホワイトバトン<br>[ターンに1回]このターンの間、自分の白コラボホロメンのアーツ+20。", //SKILL
		"[ホロパワー:-1]<br>クイックガード<br>[ゲームに1回]相手のターンで、自分の白ホロメンが相手からダメージを受ける時に使える:そのホロメン1人が受けるダメージ-20。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hYS01-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hY01/hYS01-002_OC.png", //SRC
		"兎田ぺこら", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"", //RARE
		"スタートエールセット", //PRODUCT
		"緑", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>グリーンバトン<br>[ターンに1回]このターンの間、自分の緑コラボホロメンのアーツ+20。", //SKILL
		"[ホロパワー:-1]<br>みんな頑張ろー!<br>[ゲームに1回]自分の緑ホロメン全員のHP20回復。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hYS01-003", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hY01/hYS01-003_OC.png", //SRC
		"小鳥遊キアラ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OC", //RARE
		"スタートエールセット", //PRODUCT
		"赤", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>レッドバトン<br>[ターンに1回]このターンの間、自分の赤コラボホロメンのアーツ+20。", //SKILL
		"[ホロパワー:-1]<br>さあ!もう一度!<br>[ゲームに1回]自分のアーカイブの赤ホロメン1枚を手札に戻す。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hYS01-004", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hY01/hYS01-004_OC.png", //SRC
		"星街すいせい", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OC", //RARE
		"スタートエールセット", //PRODUCT
		"青", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>ブルーバトン<br>[ターンに1回]このターンの間、自分の青コラボホロメンのアーツ+20。", //SKILL
		"[ホロパワー:-1]<br>バックショット<br>[ゲームに1回]自分のホロメンが相手のバックホロメンにダメージを与えた時に使える:その相手のバックホロメン1人に特殊ダメージ50を与える。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hY01-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY01-001_C.png", //SRC
		"白エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートエールセット", //PRODUCT
		"白", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hY02-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY02-001_C.png", //SRC
		"緑エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートエールセット", //PRODUCT
		"緑", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hY03-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY03-001_C.png", //SRC
		"赤エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートエールセット", //PRODUCT
		"赤", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hY04-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY04-001_C.png", //SRC
		"青エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"", //RARE
		"スタートエールセット", //PRODUCT
		"青", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[

		"hSD01-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-001_OSR.png", //SRC
		"ときのそら", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"スタートデッキ「ときのそら&AZKi」", //PRODUCT
		"白", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-1]<br>リプレイスメント<br>[ターンに1回]自分のステージのエール1枚を、自分のホロメンに付け替える。", //SKILL
		"[ホロパワー:-2]<br>じゃあ敵だね?<br>[ゲームに1回]相手のセンターホロメンとバックホロメン1人を交代させる。その後、このターンの間、自分の白センターホロメンのアーツ+50。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD01-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-002_OSR.png", //SRC
		"AZKi", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"スタートデッキ「ときのそら&AZKi」", //PRODUCT
		"緑", //COLOR
		"6", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-3]<br>左手に地図<br>[ターンに1回]自分のホロメンの能力でサイコロを振る時に使える:サイコロの目の数1つを宣言し、次に出る目の数を宣言した目として扱う。", //SKILL
		"[ホロパワー:-3]<br>右手にマイク<br>[ゲームに1回]自分のアーカイブのエールを自分の緑ホロメン1人に好きな枚数送る。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD01-003", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-003_C.png", //SRC
		"ときのそら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"C", //RARE
		"スタートデッキ「ときのそら&AZKi」", //PRODUCT
		"白", //COLOR
		"60", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>(๑╹ᆺ╹)ぬんぬん<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD01-004", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-004_R.png", //SRC
		"ときのそら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"R", //RARE
		"スタートデッキ「ときのそら&AZKi」", //PRODUCT
		"白", //COLOR
		"50", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>レッツダンス!<br>このターンの間、自分のセンターホロメンのアーツ+20。", //KEYWORD
		"◇<br>オンステージ!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD01-005", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-005_U.png", //SRC
		"ときのそら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"U", //RARE
		"スタートデッキ「ときのそら&AZKi」", //PRODUCT
		"白", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"白<br>ぬんぬんしよう<br>30", //ART1
		"白◇<br>あなたの心は…くもりのち晴れ!<br>50", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD01-006", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-006_RR.png", //SRC
		"ときのそら", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"RR", //RARE
		"スタートデッキ「ときのそら&AZKi」", //PRODUCT
		"白", //COLOR
		"240", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"白◇<br>ドリームライブ<br>50", //ART1
		"白緑◇<br>SorAZ シンパシー<br>60+<br>自分のステージにホロメンの〈AZKi〉がいる時、このアーツ+50。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hSD01-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-007_C.png", //SRC
		"IRyS", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #歌", //TAG
		"C", //RARE
		"スタートデッキ「ときのそら&AZKi」", //PRODUCT
		"白", //COLOR
		"50", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>HOPE<br>自分のホロパワーを見る。その中から1枚を公開し、手札に加える。そして自分の手札1枚をホロパワーにする。", //KEYWORD
		"白<br>希望の化身<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD01-008", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-008_C.png", //SRC
		"AZKi", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"C", //RARE
		"スタートデッキ「ときのそら&AZKi」", //PRODUCT
		"緑", //COLOR
		"70", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>がんばれてえらい!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD01-009", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-009_R.png", //SRC
		"AZKi", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"R", //RARE
		"スタートデッキ「ときのそら&AZKi」", //PRODUCT
		"緑", //COLOR
		"60", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>広がる地図<br>サイコロを1回振れる:4以下の時、自分のエールデッキの上から1枚を、自分のバックホロメンに送る。1の時、さらに、このホロメンをバックポジションに移動できる。", //KEYWORD
		"◇<br>ほいでほいで<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD01-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-010_U.png", //SRC
		"AZKi", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"U", //RARE
		"スタートデッキ「ときのそら&AZKi」", //PRODUCT
		"緑", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"緑◇<br>きみとあてのない旅<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD01-011", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-011_RR.png", //SRC
		"AZKi", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"RR", //RARE
		"スタートデッキ「ときのそら&AZKi」", //PRODUCT
		"緑", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"緑<br>SorAZ グラビティ<br>60青+50<br>自分のステージにホロメンの〈ときのそら〉がいる時、自分のエールデッキの上から1枚を、自分のホロメンに送る。", //ART1
		"緑緑◇<br>デスティニーソング<br>100+青+50<br>サイコロを1回振れる:奇数の時、このアーツ+50。1の時、さらに、このアーツ+50。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD01-012", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-012_C.png", //SRC
		"アイラニ・イオフィフティーン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #絵", //TAG
		"C", //RARE
		"スタートデッキ「ときのそら&AZKi」", //PRODUCT
		"緑", //COLOR
		"70", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>一緒にお絵かき!<br>自分のアーカイブの[白エールか緑エール]1枚を自分のセンターホロメンに送れる。", //KEYWORD
		"緑<br>お絵かきたのしー!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD01-013", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-013_R.png", //SRC
		"SorAZ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"R", //RARE
		"スタートデッキ「ときのそら&AZKi」", //PRODUCT
		"白緑", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇◇<br>越えたい未来<br>50<br>サイコロを1回振れる:奇数の時、自分のエールデッキの上から1枚を、このホロメンに送る。偶数の時、自分のデッキを1枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンは〈ときのそら〉〈AZKi〉としても扱う", //EXTRA
		"" //BAN
		],
	[
		"hSD01-014", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-014_U.png", //SRC
		"天音かなた", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #歌", //TAG
		"U", //RARE
		"スタートデッキ「ときのそら&AZKi」", //PRODUCT
		"◇", //COLOR
		"150", //HP
		"Spot", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"白緑<br>へい<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはBloomできない", //EXTRA
		"" //BAN
		],
	[
		"hSD01-015", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-015_U.png", //SRC
		"博衣こより", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #ケモミミ", //TAG
		"U", //RARE
		"スタートデッキ「ときのそら&AZKi」", //PRODUCT
		"◇", //COLOR
		"50", //HP
		"Spot", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>SoAzKo<br>■〈ときのそら〉とコラボした時、自分のデッキを1枚引く。<br>■〈AZKi〉とコラボした時、自分のエールデッキの上から1枚を、自分のセンターホロメンに送る。", //KEYWORD
		"◇<br>ピュアピュアピュア~<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはBloomできない", //EXTRA
		"" //BAN
		],
	[
		"hSD01-016", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-016_C.png", //SRC
		"春先のどか", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ「ときのそら&AZKi」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを3枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-017", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-017_C.png", //SRC
		"マネちゃん", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ「ときのそら&AZKi」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに1枚以上なければ使えない。<br><br>自分の手札すべてをデッキに戻してシャッフルする。そして自分のデッキを5枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-018", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-018_C.png", //SRC
		"サブパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ「ときのそら&AZKi」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキの上から5枚を見る。その中から、LIMITEDのサポートカード1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD01-019", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-019_C.png", //SRC
		"スゴイパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ「ときのそら&AZKi」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のエール1枚をアーカイブしなければ使えない。<br><br>自分のデッキから、Buzz以外の[1stホロメンか2ndホロメン]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-020", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-020_C.png", //SRC
		"ホロリスの輪", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ「ときのそら&AZKi」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"サイコロを1回振る:3以上の時、自分のアーカイブのエール1枚を自分のホロメンに送る。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD01-021", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-021_C.png", //SRC
		"First Gravity", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ「ときのそら&AZKi」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、〈ときのそら〉と〈AZKi〉を好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hY01-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY01-001_C.png", //SRC
		"白エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ「ときのそら&AZKi」", //PRODUCT
		"白", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hY02-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY02-001_C.png", //SRC
		"緑エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ「ときのそら&AZKi」", //PRODUCT
		"緑", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-001_OSR.png", //SRC
		"天音かなた", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"白", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-3]<br>ぎゅっぎゅっ<br>[ターンに1回]相手のセンターホロメンの残りHPを50にする。", //SKILL
		"[ホロパワー:-2]<br>握りつぶしちゃうぞ<br>[ゲームに1回]このターンの間、自分のホロメン1人のアーツ+50。そのホロメンの色が白の時、さらに、そのアーツ+50。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-002_OSR.png", //SRC
		"七詩ムメイ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"白", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>文明の守護者<br>[ターンに1回]相手のターンで、自分の#Promiseを持つホロメンが相手からダメージを受ける時に使える:そのホロメン1人が受けるダメージ-50。", //SKILL
		"[ホロパワー:-2]<br>アメイジング・ドローイング<br>[ゲームに1回]自分のデッキから、イベント1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-003", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-003_OSR.png", //SRC
		"アキ・ローゼンタール", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"緑", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>サバイバルパワー<br>[ターンに1回]自分のデッキから、〈石の斧〉1枚を公開し、自分の緑ホロメンに付ける。そしてデッキをシャッフルする。", //SKILL
		"[ホロパワー:-2]<br>大地の唄<br>[ゲームに1回]自分の緑センターホロメンのHPすべて回復。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-004", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-004_OSR.png", //SRC
		"兎田ぺこら", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"緑", //COLOR
		"6", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>野兎たち~<br>[ターンに1回]相手のターンで、自分のホロメンがダウンした時に使える:自分のダウンしたホロメン1人の緑エールすべてを、自分の他のホロメンに割り振って付け替える。", //SKILL
		"[ホロパワー:-3]<br>幸運兎<br>[ゲームに1回]このターンの間、自分のサイコロの目の数すべてを6として扱う。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-005", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-005_OSR.png", //SRC
		"鷹嶺ルイ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"赤", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-X]<br>女幹部の采配<br>[ターンに1回]自分の赤ホロメンの能力で手札をアーカイブする時に使える:アーカイブする手札1枚につき自分のホロパワー1枚を、かわりにアーカイブできる。", //SKILL
		"[ホロパワー:-2]<br>ホークアイ<br>[ゲームに1回]次の相手のターンの間、相手のセンターホロメンとコラボホロメンは、バトンタッチ、移動、交代できない。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-006", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-006_OSR.png", //SRC
		"小鳥遊キアラ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"赤", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>フェニックステール<br>[ターンに1回]自分のアーカイブのホロメン1枚を手札に戻す。", //SKILL
		"[ホロパワー:-2]<br>Rise from the ashes<br>[ゲームに1回]相手のターンで、自分の赤ホロメンがダウンした時に使える:自分の減るライフ-1。さらに、ダウンした1人を選び、そのホロメンを含め重なっているホロメンすべてを手札に戻す。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-007_OSR.png", //SRC
		"星街すいせい", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"青", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>ほうき星<br>[ターンに1回]この推しホロメンか自分の青ホロメンが相手のバックホロメンにダメージを与えた時に使える:その相手のバックホロメン1人に特殊ダメージ50を与える。", //SKILL
		"[ホロパワー:-2]<br>シューティングスター<br>[ゲームに1回]自分の青ホロメンが相手のセンターホロメンかコラボホロメンにダメージを与えた時に使える:相手のバックホロメン1人にそれと同じ数値の特殊ダメージを与える。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-008", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-008_OSR.png", //SRC
		"こぼ・かなえる", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"青", //COLOR
		"6", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-1]<br>レイン・シャーマニズム<br>[ターンに1回]自分の青ホロメンの能力でエールをアーカイブした時に使える:相手のホロメン1人に特殊ダメージ20を与える。", //SKILL
		"[ホロパワー:-3]<br>雨乞い<br>[ゲームに1回]自分のアーカイブのエール1~5枚を、自分の#IDを持つホロメンに割り振って送る。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-009", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-009_C.png", //SRC
		"天音かなた", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #歌", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"白", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"白<br>こんかなた~<br>40<br>このアーツは、相手のセンターホロメンしか対象にできない。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-010_U.png", //SRC
		"天音かなた", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #歌", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"白", //COLOR
		"60", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>お出かけ天使<br>このターンの間、自分のセンターホロメンのアーツ+10。自分のセンターホロメンが#4期生を持つ時、さらに、自分のセンターホロメンのアーツ+20。", //KEYWORD
		"◇<br>行ってきまーす<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-011", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-011_C.png", //SRC
		"天音かなた", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #歌", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"白", //COLOR
		"150", //HP
		"1st", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"白<br>塩対応かなたそ<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-012", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-012_U.png", //SRC
		"天音かなた", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #歌", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"白", //COLOR
		"120", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>アイドルかなたそを<br>サイコロを1回振れる:3以下の時、自分のデッキから、マスコット1枚を公開し、自分のホロメンに付ける。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>い~っぱい応援して!<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-013", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-013_R.png", //SRC
		"天音かなた", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #歌", //TAG
		"R", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"白", //COLOR
		"100", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>天使のお仕事<br>相手のセンターホロメンに特殊ダメージ30を与える(ダウンしても相手のライフは減らない)。", //KEYWORD
		"白◇<br>エンジェルステージ<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-014", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-014_RR.png", //SRC
		"天音かなた", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #歌", //TAG
		"RR", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"白", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>堕ちた天使<br>相手のセンターホロメンに特殊ダメージ50を与える。", //KEYWORD
		"白白白<br>♰漆黒の翼♰<br>100赤+50<br>このアーツで相手のホロメンをダウンさせた時、与えたダメージが残りHPを50以上オーバーしていれば、相手のライフ-1。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-015", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-015_C.png", //SRC
		"七詩ムメイ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #トリ #絵", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"白", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"白<br>Oh,Hi<br>10+<br>このターンに自分がサポートカードを使っていた時、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-016", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-016_U.png", //SRC
		"七詩ムメイ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #トリ #絵", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"白", //COLOR
		"60", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>白いキャンバス<br>自分のセンターホロメンが#Promiseを持つ時、自分のデッキを1枚引く。", //KEYWORD
		"◇<br>リラックスタイム<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-017", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-017_C.png", //SRC
		"七詩ムメイ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #トリ #絵", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"白", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"白<br>一緒にお出かけ<br>20", //ART1
		"白◇<br>コーヒーブレイク<br>60", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-018", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-018_C.png", //SRC
		"七詩ムメイ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #トリ #絵", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"白", //COLOR
		"120", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"白<br>思い出の欠片<br>20+<br>自分のデッキの上から1枚を公開できる:公開したカードが#Promiseを持つ時、このアーツ+20。そして公開したカードを手札に加える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-019", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-019_U.png", //SRC
		"七詩ムメイ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #トリ #絵", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"白", //COLOR
		"100", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>みんなと歌って踊りたい!<br>DebutからBloomした時、自分のデッキから、#Promiseを持つBuzz以外の[Debutホロメンか1stホロメン]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>いつも応援してくれてありがとう!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-020", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-020_R.png", //SRC
		"七詩ムメイ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #トリ #絵", //TAG
		"R", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"白", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>あの日の約束<br>自分のデッキから、#Promiseを持つホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"白◇◇<br>みんな一緒に<br>70+紫+50<br>このターンの間、自分のバックホロメン1人につき、自分のセンターホロメンとコラボホロメンのアーツ+10。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-021", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-021_C.png", //SRC
		"ときのそら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"白", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"白<br>みんな~こんそめ~<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-022", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-022_U.png", //SRC
		"ときのそら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"白", //COLOR
		"110", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>楽しむ準備はできてる!?<br>自分のデッキを1枚引く。", //KEYWORD
		"◇<br>最高の一日にしようね♪<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-023", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-023_RR.png", //SRC
		"ときのそら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"RR", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"白", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>私たちは前に向かって…!<br>自分のデッキを2枚引く。", //KEYWORD
		"白白◇<br>止まらねえぞ<br>80赤+50<br>サイコロを1回振れる:奇数の時、同じホロメンに、このアーツをもう1回使う(このアーツはそのホロメンがダウンするまで繰り返せる)。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-024", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-024_C.png", //SRC
		"ベスティア・ゼータ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"白", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>ミッションスタート<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-025", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-025_C.png", //SRC
		"ベスティア・ゼータ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"白", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"白<br>温泉は飲まないでね!<br>40", //ART1
		"白◇<br>温泉でくつろぐ一日を<br>60", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-026", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-026_U.png", //SRC
		"ベスティア・ゼータ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"白", //COLOR
		"110", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>新たな運命<br>DebutからBloomした時、自分のデッキから、#ID3期生を持つBuzz以外の[Debutホロメンか1stホロメン]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>ステージみんな「私のもの」<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-027", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-027_RR.png", //SRC
		"ベスティア・ゼータ", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"RR", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"白", //COLOR
		"200", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>V.7<br>[ターンに1回][コラボポジション限定]自分のホロメンが相手からダメージを受ける時、サイコロを1回振れる:奇数の時、そのダメージを受けない。", //KEYWORD
		"白◇◇<br>アクセスコード:ID<br>70+<br>自分のセンターホロメンが#IDを持つ時、このアーツ+50。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP01-028", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-028_C.png", //SRC
		"IRyS", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #歌", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"白", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>ハイRyS!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-029", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-029_C.png", //SRC
		"IRyS", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #歌", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"白", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"白◇<br>清楚なネフィリムです!<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-030", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-030_U.png", //SRC
		"IRyS", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #歌", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"白", //COLOR
		"110", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ステージを希望で包もう!<br>このターンの間、自分の#Promiseを持つ[センターホロメンとコラボホロメン]のアーツ+30。", //KEYWORD
		"◇<br>一生懸命歌うから見ててね!<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"1" //BAN
		],
	[
		"hBP01-031", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-031_R.png", //SRC
		"IRyS", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #歌", //TAG
		"R", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"白", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>希望の庭園<br>自分のホロパワーを見る。その中から1枚を公開し、手札に加える。そして自分のデッキの上から1枚をホロパワーにする。", //KEYWORD
		"白◇◇<br>約束の力<br>50+赤+50<br>自分の#Promiseを持つホロメン1人につき、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-032", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-032_C.png", //SRC
		"アキ・ローゼンタール", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #ハーフエルフ #お酒", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"緑", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>アロ~ナ!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-033", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-033_U.png", //SRC
		"アキ・ローゼンタール", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #ハーフエルフ #お酒", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"緑", //COLOR
		"50", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ヒーリングランウェイ<br>サイコロを1回振れる:奇数の時、自分の緑ホロメン1人のHP20回復。", //KEYWORD
		"緑<br>アフターパーティー<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-034", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-034_C.png", //SRC
		"アキ・ローゼンタール", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #ハーフエルフ #お酒", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"緑", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"緑<br>あらあら<br>30", //ART1
		"緑◇<br>むぎゅむぎゅ雑談<br>50", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-035", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-035_C.png", //SRC
		"アキ・ローゼンタール", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #ハーフエルフ #お酒", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"緑", //COLOR
		"120", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ブレーメンの音楽祭<br>自分のアーカイブのツール1枚を自分のホロメンに付けられる。", //KEYWORD
		"緑<br>アキロゼ幻想曲<br>40<br>このホロメンにツールが付いている時、自分のエールデッキの上から1枚を、自分のホロメンに送る。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-036", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-036_U.png", //SRC
		"アキ・ローゼンタール", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #ハーフエルフ #お酒", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"緑", //COLOR
		"100", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ロゼ隊のみんな応援しててね!<br>自分のホロメン1人のHP20回復。", //KEYWORD
		"◇<br>今日もがんばローゼ!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-037", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-037_R.png", //SRC
		"アキ・ローゼンタール", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #ハーフエルフ #お酒", //TAG
		"R", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"緑", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ゴシックドール<br>自分のエールデッキの上から1枚を、自分のホロメンに送る。その後、このホロメンにツールが付いている時、このホロメンのHP40回復。", //KEYWORD
		"緑緑緑<br>秘密の合鍵<br>70+白+50<br>このホロメンにツールが付いている時、このアーツ+50。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-038", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-038_C.png", //SRC
		"兎田ぺこら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ケモミミ", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"緑", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"緑<br>こんぺこー!<br>20+<br>サイコロを1回振れる:偶数の時、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-039", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-039_U.png", //SRC
		"兎田ぺこら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ケモミミ", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"緑", //COLOR
		"60", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ギャラクシーアイドル<br>自分の推しホロメンが〈兎田ぺこら〉の時、サイコロを1回振れる:偶数の時、自分のエールデッキの上から1枚を、自分のホロメンに送る。", //KEYWORD
		"◇<br>無重力ジャンプ!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-040", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-040_C.png", //SRC
		"兎田ぺこら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ケモミミ", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"緑", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"緑◇<br>おつぺこでした<br>60", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-041", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-041_U.png", //SRC
		"兎田ぺこら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ケモミミ", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"緑", //COLOR
		"90", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>成長した兎田ぺこらを<br>自分のエールデッキの上から1枚を、自分のセンターホロメンかコラボホロメンに送る。", //KEYWORD
		"◇<br>見逃しちゃだめぺこだよ!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-042", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-042_R.png", //SRC
		"兎田ぺこら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ケモミミ", //TAG
		"R", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"緑", //COLOR
		"120", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"緑<br>白い砂浜と兎少女<br>40", //ART1
		"緑緑<br>きtらあああ<br>50+<br>サイコロを1回振れる:出た目の数1につき、このアーツ+10。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-043", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-043_RR.png", //SRC
		"兎田ぺこら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ケモミミ", //TAG
		"RR", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"緑", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>プリンセスドレス<br>このホロメンのHP50回復。", //KEYWORD
		"緑緑緑◇<br>全人類兎化計画<br>60+青+50<br>サイコロを3回振れる:出た目の合計数1につき、このアーツ+10。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-044", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-044_C.png", //SRC
		"AZKi", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"緑", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>こんあずき~<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-045", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-045_U.png", //SRC
		"AZKi", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"緑", //COLOR
		"50", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>Overwrite<br>自分のライフが3以下の間、このホロメンは、自分の手札の2nd〈AZKi〉に、Bloomレベルを無視してBloomできる。", //KEYWORD
		"緑<br>海辺の街できみと<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-046", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-046_C.png", //SRC
		"AZKi", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"緑", //COLOR
		"100", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>開拓者のみんながいたから<br>自分のステージのエール1~3枚を選び、自分のホロメンに割り振って付け替えられる。", //KEYWORD
		"◇<br>こんな素敵な世界に来れました!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-047", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-047_RR.png", //SRC
		"AZKi", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"RR", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"緑", //COLOR
		"220", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>いのちの軌跡<br>このホロメンのHP40回復。その後、サイコロを1回振れる:奇数の時、自分のアーカイブの緑エール1~3枚をこのホロメンに送れる。", //KEYWORD
		"緑緑緑◇<br>新たな地図<br>120白+50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-048", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-048_C.png", //SRC
		"風真いろは", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"緑", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>皆殿、風真いろはでござる~<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-049", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-049_C.png", //SRC
		"風真いろは", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"緑", //COLOR
		"180", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"緑<br>とれたてナス<br>30", //ART1
		"緑◇<br>おひとついかがでござるか?<br>50", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-050", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-050_U_02.png", //SRC
		"風真いろは", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"緑", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>用心棒<br>[コラボポジション限定]相手のホロメンのアーツは、自分のコラボホロメンしか対象にできない(特殊ダメージは除く)。", //KEYWORD
		"緑◇<br>元気を全力でお届けします!<br>20<br>自分のエールデッキの上から1枚を、自分の〈風真いろは〉以外の#秘密結社holoXを持つホロメンに送る。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-051", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-051_RR.png", //SRC
		"風真いろは", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX", //TAG
		"RR", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"緑", //COLOR
		"250", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"緑◇<br>エールを束ねて<br>50+<br>[コラボポジション限定]このホロメンのエール1枚につき、このアーツ+20(エールは最大5枚まで)。", //ART1
		"緑◇◇<br>風華の輝き<br>70", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP01-052", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-052_C.png", //SRC
		"アイラニ・イオフィフティーン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #絵", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"緑", //COLOR
		"70", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>スラマッパギ!<br>10<br>自分のステージのエール1枚を、自分の#IDを持つホロメンに付け替えられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-053", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-053_C.png", //SRC
		"アイラニ・イオフィフティーン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #絵", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"緑", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇◇<br>あなたの愛しの宇宙人<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-054", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-054_U.png", //SRC
		"アイラニ・イオフィフティーン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #絵", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"緑", //COLOR
		"120", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>緑の光が広がる海<br>自分のエールデッキの上から1枚を、自分の〈アイラニ・イオフィフティーン〉以外の#IDを持つホロメンに送る。", //KEYWORD
		"◇<br>楽しみにしてるよ!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-055", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-055_R.png", //SRC
		"アイラニ・イオフィフティーン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #絵", //TAG
		"R", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"緑", //COLOR
		"180", //HP
		"2nd", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>AREA 15<br>自分のアーカイブのエール1枚ずつを、自分の#IDを持つホロメン1~3人に送れる。", //KEYWORD
		"緑◇◇<br>リレーションスカイ<br>100+青+50<br>自分のステージに〈アイラニ・イオフィフティーン〉以外の#IDを持つホロメンがいる時、このアーツ+50。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-056", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-056_C.png", //SRC
		"鷹嶺ルイ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #トリ #お酒", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"赤", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>皆さん、待っ鷹ね?<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-057", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-057_U.png", //SRC
		"鷹嶺ルイ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #トリ #お酒", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"赤", //COLOR
		"60", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>アポイント<br>相手のコラボホロメンに特殊ダメージ10を与える。", //KEYWORD
		"赤<br>漆黒の翼で誘おう<br>20<br>相手のコラボホロメンに特殊ダメージ10を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-058", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-058_C.png", //SRC
		"鷹嶺ルイ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #トリ #お酒", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"赤", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"赤<br>こんルイルイ<br>30", //ART1
		"赤◇<br>おつルイルイ><br>50", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-059", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-059_C.png", //SRC
		"鷹嶺ルイ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #トリ #お酒", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"赤", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"赤<br>パーティーへようこそ<br>30", //ART1
		"赤赤<br>Lui’s Party<br>50<br>自分の手札1枚をアーカイブできる:自分のデッキから、Buzz以外の1stホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-060", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-060_U.png", //SRC
		"鷹嶺ルイ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #トリ #お酒", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"赤", //COLOR
		"100", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>本当にみんなのおかげ!!<br>DebutからBloomした時、自分の手札1枚をアーカイブできる:自分のデッキを2枚引く。", //KEYWORD
		"◇<br>しっかりついてきてよね!<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-061", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-061_R.png", //SRC
		"鷹嶺ルイ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #トリ #お酒", //TAG
		"R", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"赤", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>組織の司令塔<br>自分のアーカイブの#秘密結社holoXを持つホロメン1~2枚を手札に戻せる。", //KEYWORD
		"赤赤◇<br>ホークレイヴ<br>60黄+50<br>自分の手札1~5枚をアーカイブできる:相手のセンターホロメンかコラボホロメンどちらかに、アーカイブしたカード1枚につき特殊ダメージ20を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-062", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-062_C.png", //SRC
		"小鳥遊キアラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #トリ", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"赤", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>キッケリキー!<br>20+<br>自分の手札1枚をアーカイブできる:このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-063", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-063_U.png", //SRC
		"小鳥遊キアラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #トリ", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"赤", //COLOR
		"60", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>きわわの魔法<br>自分のセンターホロメンが#トリを持つ時、自分の手札1枚をアーカイブできる:自分のデッキから、マスコット1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"赤<br>もふもふタイム<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-064", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-064_C.png", //SRC
		"小鳥遊キアラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #トリ", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"赤", //COLOR
		"130", //HP
		"1st", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"赤<br>auf Wiedersehen!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-065", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-065_U.png", //SRC
		"小鳥遊キアラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #トリ", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"赤", //COLOR
		"110", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>Let's do this!!!!<br>自分のデッキの上から3枚を見る。その中から、ホロメン1枚を公開し、手札に加える。そして残ったカードをアーカイブする。", //KEYWORD
		"◇<br>盛り上げたいとおもいます!<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-066", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-066_R.png", //SRC
		"小鳥遊キアラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #トリ", //TAG
		"R", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"赤", //COLOR
		"120", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"赤<br>不死鳥の剣姫<br>50", //ART1
		"赤赤<br>跪きなさい。<br>40<br>このホロメンに重なっているホロメン1枚をアーカイブできる:相手のコラボホロメンに特殊ダメージ40を与える。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-067", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-067_RR.png", //SRC
		"小鳥遊キアラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #トリ", //TAG
		"RR", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"赤", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"赤赤<br>焔色の導き<br>70緑+50", //ART1
		"赤赤赤<br>マジェスティック・フェニックス<br>80+緑+50<br>自分のアーカイブのホロメン1枚につき、このアーツ+10。そして自分のアーカイブのホロメン6枚をデッキに戻してシャッフルする。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-068", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-068_C.png", //SRC
		"尾丸ポルカ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ケモミミ", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"赤", //COLOR
		"70", //HP
		"Debut", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>ポルカおるよ!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-069", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-069_C.png", //SRC
		"尾丸ポルカ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ケモミミ", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"赤", //COLOR
		"180", //HP
		"1st", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"赤<br>おはぽる<br>20", //ART1
		"赤◇<br>おそぽる<br>40", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-070", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-070_U.png", //SRC
		"尾丸ポルカ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ケモミミ", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"赤", //COLOR
		"110", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>宴の始まりだ!<br>自分のデッキから、ファン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"赤◇<br>共依存<br>70<br>このアーツは、このホロメンに〈座員〉が付いていないと使えない。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-071", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-071_RR.png", //SRC
		"尾丸ポルカ", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ケモミミ", //TAG
		"RR", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"赤", //COLOR
		"240", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ポルカイリュージョン<br>自分のアーカイブの〈座員〉1枚を手札に戻せる。", //KEYWORD
		"赤◇<br>ポルカサーカス<br>50+<br>自分のホロメン全員に付いているファン1枚につき、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP01-072", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-072_C.png", //SRC
		"ハコス・ベールズ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #ケモミミ", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"赤", //COLOR
		"80", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>WAZZUP!!<br>20<br>このホロメンに赤エールが付いている時、サイコロを1回振れる:奇数の時、相手のコラボホロメンに特殊ダメージ20を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-073", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-073_C.png", //SRC
		"ハコス・ベールズ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #ケモミミ", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"赤", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"赤◇<br>WITNESS ME!!<br>60", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-074", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-074_U.png", //SRC
		"ハコス・ベールズ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #ケモミミ", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"赤", //COLOR
		"90", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ネズミアイドルがいよいよ登場!<br>DebutからBloomした時、自分のアーカイブの[Debutホロメンか1stホロメン]1枚を手札に戻せる:戻したカードが#ENを持つ時、相手のコラボホロメンに特殊ダメージ20を与える。", //KEYWORD
		"◇<br>楽しい時間の始まりだ!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-075", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-075_R.png", //SRC
		"ハコス・ベールズ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #ケモミミ", //TAG
		"R", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"赤", //COLOR
		"180", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>カオスシャッフル<br>お互い、手札すべてを好きな順でデッキの下に戻す。次に、お互い、デッキに戻したカード1枚につき、それぞれのデッキを1枚引く。", //KEYWORD
		"赤◇<br>Disorder<br>100緑+50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-076", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-076_C.png", //SRC
		"星街すいせい", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"青", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>スターの原石<br>20<br>相手のバックホロメン1人に特殊ダメージ10を与える(ダウンしても相手のライフは減らない)。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-077", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-077_U.png", //SRC
		"星街すいせい", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"青", //COLOR
		"70", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>煌きのワードローブ<br>自分の推しホロメンが〈星街すいせい〉の時、このホロメンの青エール1枚をアーカイブできる:自分のデッキを2枚引く。", //KEYWORD
		"青<br>新しい衣装<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-078", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-078_C.png", //SRC
		"星街すいせい", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"青", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"青<br>ストリートスナップ<br>30", //ART1
		"青◇<br>木漏れ日のひと時<br>50", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-079", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-079_U.png", //SRC
		"星街すいせい", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"青", //COLOR
		"120", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>あっと驚かせるから見逃さないでね!<br>相手のバックホロメン1人に特殊ダメージ20を与える(ダウンしても相手のライフは減らない)。", //KEYWORD
		"◇◇<br>すいちゃんはーー今日もかわいいーー!!<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-080", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-080_R.png", //SRC
		"星街すいせい", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"R", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"青", //COLOR
		"110", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>雪山の記憶<br>サイコロを1回振れる:奇数の時、相手のHPが40以上減っているバックホロメン1人をダウンさせる(ダウンしても相手のライフは減らない)。", //KEYWORD
		"青青<br>戦うメイドさん<br>70", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-081", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-081_RR.png", //SRC
		"星街すいせい", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"RR", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"青", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>空を駆ける光<br>自分のエールデッキの上から1枚を、自分の青ホロメンに送る。", //KEYWORD
		"青青青◇<br>輝く彗星<br>60+赤+50<br>このホロメンの青エール2枚をアーカイブできる:このホロメンに重なっているホロメン1枚につき、このアーツ+60(このアーツは相手のバックホロメンも対象にできる)。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-082", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-082_C.png", //SRC
		"こぼ・かなえる", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"青", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"青<br>ぼこぼこぼこぼ<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-083", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-083_U.png", //SRC
		"こぼ・かなえる", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"青", //COLOR
		"70", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>こぼを海に連れて!<br>自分のセンターホロメンが#IDを持つ時、サイコロを1回振れる:3以上の時、自分のエールデッキの上から1枚を、自分のホロメンに送る。", //KEYWORD
		"◇<br>波だ~! 泳げ~!<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-084", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-084_C.png", //SRC
		"こぼ・かなえる", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"青", //COLOR
		"180", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"青◇<br>猫になる~<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-085", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-085_C.png", //SRC
		"こぼ・かなえる", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"青", //COLOR
		"120", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"青<br>perayaan<br>40", //ART1
		"青◇<br>レインドロップス<br>50<br>相手のバックホロメン3人に特殊ダメージ10を与える(ダウンしても相手のライフは減らない)。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-086", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-086_U.png", //SRC
		"こぼ・かなえる", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"青", //COLOR
		"110", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>バーチャルマーケティング<br>自分の#IDを持つホロメンのエール1枚をアーカイブできる:相手のバックホロメン全員に特殊ダメージ10を与える(ダウンしても相手のライフは減らない)。", //KEYWORD
		"◇<br>OnAeru<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-087", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-087_R.png", //SRC
		"こぼ・かなえる", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"R", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"青", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"青◇<br>雨のマントラ<br>40紫+50<br>このホロメンのエール1枚をアーカイブできる:相手のバックホロメン全員に特殊ダメージ20を与える(ダウンしても相手のライフは減らない)。", //ART1
		"青青◇<br>波のマントラ<br>40紫+50<br>このホロメンのエール2枚をアーカイブできる:相手のセンターホロメンに、相手のバックホロメン全員が受けているダメージの合計数と同じ数値の特殊ダメージを与える。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-088", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-088_C.png", //SRC
		"ムーナ・ホシノヴァ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #歌", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"青", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"青<br>ムーン ムーン ムーナだよ!<br>10<br>サイコロを1回振れる:偶数の時、相手のバックホロメン1人に特殊ダメージ20を与える(ダウンしても相手のライフは減らない)。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-089", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-089_C.png", //SRC
		"ムーナ・ホシノヴァ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #歌", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"青", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"青◇<br>おつムーナ<br>60", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-090", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-090_U.png", //SRC
		"ムーナ・ホシノヴァ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #歌", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"青", //COLOR
		"110", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ラピスラズリ<br>自分のエールデッキから、[緑エールか青エール]1枚を公開し、自分のホロメンに送る。そしてエールデッキをシャッフルする。", //KEYWORD
		"◇<br>楽しみにしてて!!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-091", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-091_RR.png", //SRC
		"ムーナ・ホシノヴァ", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #歌", //TAG
		"RR", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"青", //COLOR
		"240", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇◇<br>月は夜に。<br>50", //ART1
		"青◇◇<br>ムーンナイトディーバ<br>80<br>このホロメンの[緑エールか青エール]1枚をアーカイブできる:相手のバックホロメン1人に特殊ダメージ30を与える。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP01-092", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-092_C.png", //SRC
		"オーロ・クロニー", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"青", //COLOR
		"70", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"青<br>クロにちは~<br>10<br>このホロメンのエール1枚を、自分の他の#Promiseを持つホロメンに付け替えられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-093", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-093_C.png", //SRC
		"オーロ・クロニー", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"青", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>クロやすみ~<br>40", //ART1
		"青◇<br>お休みクロタイム<br>60", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-094", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-094_U.png", //SRC
		"オーロ・クロニー", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"青", //COLOR
		"120", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>クロにちは!<br>自分のエールデッキから、自分の#Promiseを持つホロメン1人と同色のエール1枚を公開し、自分の#Promiseを持つホロメンに送る。そしてエールデッキをシャッフルする。", //KEYWORD
		"◇<br>忘れられないfesにしよう!<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-095", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-095_R.png", //SRC
		"オーロ・クロニー", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise", //TAG
		"R", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"青", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>巻き戻し<br>相手のバックホロメン1人をDebutホロメンに戻す(ダメージを無くした後、Debutホロメン1枚とエールすべてを残し、他のカードすべてを手札に戻す)。", //KEYWORD
		"青◇◇<br>早送り<br>60赤+50<br>自分のこのターンに出したDebutバックホロメン1人を、自分の手札の1stホロメンにBloomできる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-096", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-096_R.png", //SRC
		"兎田ぺこら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ケモミミ", //TAG
		"R", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"◇", //COLOR
		"80", //HP
		"Spot", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>それは「冒険」<br>サイコロを1回振れる:偶数の時、自分のデッキから、Buzzホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>ぺこら~扉の向こう側へ~<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはBloomできない", //EXTRA
		"" //BAN
		],
	[
		"hBP01-097", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-097_R.png", //SRC
		"不知火フレア", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ハーフエルフ", //TAG
		"R", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"◇", //COLOR
		"80", //HP
		"Spot", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>それは「愛と絆の物語」<br>自分のセンターホロメンとお休みしていないバックホロメン1人を交代させる。", //KEYWORD
		"◇<br>フレア~扉の向こう側へ~<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはBloomできない", //EXTRA
		"" //BAN
		],
	[
		"hBP01-098", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-098_R.png", //SRC
		"白銀ノエル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #お酒", //TAG
		"R", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"◇", //COLOR
		"90", //HP
		"Spot", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>それは「俺」<br>自分のアーカイブのエール1枚を自分のホロメンに送れる。", //KEYWORD
		"◇◇<br>ノエル~扉の向こう側へ~<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはBloomできない", //EXTRA
		"" //BAN
		],
	[
		"hBP01-099", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-099_R.png", //SRC
		"宝鐘マリン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #絵 #海", //TAG
		"R", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"◇", //COLOR
		"70", //HP
		"Spot", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>それは「エジンバラ城」<br>サイコロを1回振れる:奇数の時、相手のセンターホロメンとバックホロメン1人を交代させる。", //KEYWORD
		"◇<br>マリン~扉の向こう側へ~<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはBloomできない", //EXTRA
		"" //BAN
		],
	[
		"hBP01-100", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-100_C.png", //SRC
		"森カリオペ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #歌", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"◇", //COLOR
		"70", //HP
		"Spot", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ソウル収穫<br>自分のアーカイブのエール1~3枚をエールデッキに戻せる。そしてエールデッキをシャッフルする。", //KEYWORD
		"◇<br>ソウルご案内<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはBloomできない", //EXTRA
		"" //BAN
		],
	[
		"hBP01-101", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-101_C.png", //SRC
		"ワトソン・アメリア", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"◇", //COLOR
		"80", //HP
		"Spot", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>手がかり発見<br>自分のアーカイブのアイテム1枚を手札に戻せる。", //KEYWORD
		"◇◇<br>初歩的なことなんでしょう?<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはBloomできない", //EXTRA
		"" //BAN
		],
	[
		"hBP01-102", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-102_U.png", //SRC
		"アイドルマイク", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、#歌を持つホロメンを好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP01-103", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-103_U.png", //SRC
		"ゲーミングパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のホロパワー1枚をアーカイブしなければ使えない。<br><br>自分のデッキから、自分の推しホロメンと同色のBuzz以外の[Debutホロメンか1stホロメン]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP01-104", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-104_C.png", //SRC
		"ふつうのパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキから、Debutホロメン1枚を公開し、ステージに出す。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-105", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-105_U.png", //SRC
		"ペンライト", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のホロパワー1枚をアーカイブしなければ使えない。<br><br>自分のエールデッキから、自分のホロメン1人と同色のエール1枚を公開し、自分のホロメンに送る。そしてエールデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP01-106", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-106_U.png", //SRC
		"あとは任せた!", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のセンターホロメンとお休みしていないバックホロメン1人を交代させる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-107", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-107_C.png", //SRC
		"アンコール", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のアーカイブのエール1~3枚をエールデッキに戻す。そしてエールデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-108", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-108_U.png", //SRC
		"じゃあ敵だね", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"相手のセンターホロメンとバックホロメン1人を交代させる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP01-109", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-109_U.png", //SRC
		"月と兎の物語", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、〈兎田ぺこら〉と〈ムーナ・ホシノヴァ〉を好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP01-110", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-110_U.png", //SRC
		"鈍器でぶっ叩くわよ!", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"サイコロを1回振る:3以下の時、相手のホロメンのエール1枚をアーカイブする。<br><br>◆自分の推しホロメンが〈七詩ムメイ〉の時、能力変更可能<br>[ゲームに1回]相手のセンターホロメンのエール2枚をアーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP01-111", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-111_U.png", //SRC
		"ホロライブインドネシア3期生", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、#ID3期生を持つホロメンを好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP01-112", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-112_U.png", //SRC
		"わくわくいたずらタイム", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"サイコロを1回振る:4以上の時、相手のバックホロメン1人に特殊ダメージ20を与える(ダウンしても相手のライフは減らない)。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-113", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-113_U.png", //SRC
		"Promise", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、#Promiseを持つホロメンを好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP01-114", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-114_C.png", //SRC
		"石の斧", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■このツールが付いているホロメンのアーツ+20。<br>■このツールが付いているホロメンがアーツを使った時、このホロメンに特殊ダメージ10を与える。<br><br>◆1st以上の〈アキ・ローゼンタール〉に付いていたら能力追加<br>[ターンに1回]自分の能力で、このホロメンが回復した時、自分のデッキを1枚引く。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-115", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-115_U.png", //SRC
		"星街すいせいのマイク", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このツールが付いているホロメンのアーツ+10。<br><br>◆1st以上の〈星街すいせい〉に付いていたら能力追加<br>このツールが付いているホロメンが相手のホロメンをダウンさせた時、自分のエールデッキの上から1枚を、このホロメンに送る。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-116", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-116_C.png", //SRC
		"うぱお", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのアーツ+10。<br><br>◆〈天音かなた〉に付いていたら能力追加<br>[ターンに1回]相手のターンで、このマスコットが付いているホロメンがダメージを受けた時、相手のセンターホロメンに特殊ダメージ20を与える。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-117", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-117_C.png", //SRC
		"フレンド", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのアーツ+10。<br><br>◆〈七詩ムメイ〉に付いていたら能力追加<br>相手のターンで、このマスコットが付いているホロメンがダメージを受ける時、このマスコットをアーカイブできる:このマスコットが付いていたホロメンが受けるダメージ-30。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-118", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-118_C.png", //SRC
		"あん肝", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのHP+10。<br><br>◆〈ときのそら〉に付いていたら能力追加<br>このマスコットが付いているホロメンがアーツを使う時、このマスコットを白エールとしても扱う。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-119", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-119_C.png", //SRC
		"ジョブズ", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのHP+10。<br><br>◆〈アキ・ローゼンタール〉に付いていたら能力追加<br>このマスコットが付いているホロメンがアーツを使った時、自分のホロメン1人のHP10回復。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-120", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-120_C.png", //SRC
		"がんも", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのアーツ+10。<br><br>◆〈鷹嶺ルイ〉に付いていたら能力追加<br>このマスコットが付いているホロメンがセンターポジションでアーツを使った時、自分のデッキを1枚引く。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-121", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-121_C.png", //SRC
		"Kotori", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンがセンターポジションかコラボポジションで受けるダメージ-10。<br><br>◆〈小鳥遊キアラ〉に付いていたら能力追加<br>このマスコットが付いているホロメンのBloomレベルが上がった時、自分のデッキを1枚引く。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-122", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-122_C.png", //SRC
		"ロゼ隊", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"相手のターンで、このファンが付いているホロメンがダウンした時、自分のエールデッキの上から1枚を、自分の〈アキ・ローゼンタール〉に送る。<br><br>このファンは、自分の〈アキ・ローゼンタール〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-123", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-123_C.png", //SRC
		"野うさぎ同盟", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このファンが付いているホロメンが能力でサイコロを振った時、このファンをアーカイブできる:サイコロを1回振り直す。<br><br>このファンは、自分の〈兎田ぺこら〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-124", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-124_C.png", //SRC
		"開拓者", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"相手のターンで、このファンが付いているホロメンがダウンした時、このファンが付いているホロメンのエール1枚を、自分の他のホロメンに付け替える。<br><br>このファンは、自分の〈AZKi〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-125", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-125_C.png", //SRC
		"KFP", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このファンをホロメンに手札から付けた時、自分の手札1枚をアーカイブできる:自分のデッキを1枚引く。<br><br>このファンは、自分の〈小鳥遊キアラ〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-126", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-126_C.png", //SRC
		"座員", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■このファンが付いているホロメンがアーツを使う時、このファンを赤エールとしても扱う。<br>■このファンが付いているホロメンが受けるダメージ+10。<br><br>このファンは、自分の〈尾丸ポルカ〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD01-019", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-019_C.png", //SRC
		"スゴイパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のエール1枚をアーカイブしなければ使えない。<br><br>自分のデッキから、Buzz以外の[1stホロメンか2ndホロメン]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-020", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-020_C.png", //SRC
		"ホロリスの輪", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"サイコロを1回振る:3以上の時、自分のアーカイブのエール1枚を自分のホロメンに送る。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD01-016", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-016_C.png", //SRC
		"春先のどか", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを3枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-017", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-017_C.png", //SRC
		"マネちゃん", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに1枚以上なければ使えない。<br><br>自分の手札すべてをデッキに戻してシャッフルする。そして自分のデッキを5枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hY01-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY01-001_C.png", //SRC
		"白エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"白", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hY02-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY02-001_C.png", //SRC
		"緑エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"緑", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hY03-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY03-001_C.png", //SRC
		"赤エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"赤", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hY04-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY04-001_C.png", //SRC
		"青エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"", //RARE
		"ブースターパック「ブルーミングレディアンス」", //PRODUCT
		"青", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD02-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD02/hSD02-001_OC.png", //SRC
		"百鬼あやめ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"OC", //TAG
		"", //RARE
		"スタートデッキ 赤 百鬼あやめ", //PRODUCT
		"赤", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:2]<br>レッドマイク<br>[ターンに1回]このターンの間、自分の赤センターホロメンのアーツ+20。", //SKILL
		"[ホロパワー:1]<br>さあ!もう一度!<br>[ゲームに1回]自分のアーカイブの赤ホロメン1枚を手札に戻す。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD02-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD02/hSD02-002_C.png", //SRC
		"百鬼あやめ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #シューター", //TAG
		"C", //RARE
		"スタートデッキ 赤 百鬼あやめ", //PRODUCT
		"赤", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"赤<br>こんなきり~<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hSD02-003", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD02/hSD02-003_C.png", //SRC
		"百鬼あやめ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #シューター", //TAG
		"C", //RARE
		"スタートデッキ 赤 百鬼あやめ", //PRODUCT
		"赤", //COLOR
		"70", //HP
		"Debut", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>業<br>相手のコラボホロメンに特殊ダメージ10を与える。", //KEYWORD
		"◇<br>不知火<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD02-004", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD02/hSD02-004_U.png", //SRC
		"百鬼あやめ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #シューター", //TAG
		"U", //RARE
		"スタートデッキ 赤 百鬼あやめ", //PRODUCT
		"赤", //COLOR
		"60", //HP
		"Debut", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>あやめのひととせ<br>このホロメンに〈ぽよ余〉が付いている時、このターンの間、自分のセンターホロメンのアーツ+20。", //KEYWORD
		"赤<br>おだんごおいしい余<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD02-005", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD02/hSD02-005_C.png", //SRC
		"百鬼あやめ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #シューター", //TAG
		"C", //RARE
		"スタートデッキ 赤 百鬼あやめ", //PRODUCT
		"赤", //COLOR
		"140", //HP
		"1st", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>寝る余~<br>20", //ART1
		"赤◇<br>おつなきりー<br>60", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD02-006", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD02/hSD02-006_C.png", //SRC
		"百鬼あやめ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #シューター", //TAG
		"C", //RARE
		"スタートデッキ 赤 百鬼あやめ", //PRODUCT
		"赤", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>お誕生日会<br>自分の手札1枚をアーカイブできる:相手のセンターホロメンかコラボホロメンに特殊ダメージ20を与える。", //KEYWORD
		"赤<br>一緒にお祝い<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD02-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD02/hSD02-007_U.png", //SRC
		"百鬼あやめ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #シューター", //TAG
		"U", //RARE
		"スタートデッキ 赤 百鬼あやめ", //PRODUCT
		"赤", //COLOR
		"120", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>どーっちどっち♪<br>DebutからBloomした時、自分のデッキの上から2枚を見る。その中から、1枚を公開し、手札に加える。そして残ったカードをアーカイブする。", //KEYWORD
		"◇<br>輝いた余を見逃さないでね~~!!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD02-008", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD02/hSD02-008_R.png", //SRC
		"百鬼あやめ", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #シューター", //TAG
		"R", //RARE
		"スタートデッキ 赤 百鬼あやめ", //PRODUCT
		"赤", //COLOR
		"230", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"赤◇<br>ファンシーバースデー<br>40", //ART1
		"赤赤◇<br>プレゼント何かな?<br>50<br>自分の手札1枚をアーカイブできる:相手のセンターホロメンかコラボホロメンに特殊ダメージ50を与える。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hSD02-009", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD02/hSD02-009_RR.png", //SRC
		"百鬼あやめ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #シューター", //TAG
		"RR", //RARE
		"スタートデッキ 赤 百鬼あやめ", //PRODUCT
		"赤", //COLOR
		"180", //HP
		"2nd", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"赤<br>あやふぶみの「あや」担当<br>60黄+50", //ART1
		"赤赤◇<br>余ーだ余<br>40黄+50<br>自分の手札1~3枚をアーカイブできる:相手のセンターホロメンに、アーカイブしたカード1枚につき、特殊ダメージ40を与える。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD02-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD02/hSD02-010_U.png", //SRC
		"白上フブキ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #ゲーマーズ #ケモミミ #絵", //TAG
		"U", //RARE
		"スタートデッキ 赤 百鬼あやめ", //PRODUCT
		"◇", //COLOR
		"80", //HP
		"Spot", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>帰ってきなさーい<br>自分のアーカイブのマスコット1枚を手札に戻せる。", //KEYWORD
		"◇<br>あやふぶみの「ふぶ」担当<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはBloomできない", //EXTRA
		"" //BAN
		],
	[
		"hSD02-011", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD02/hSD02-011_U.png", //SRC
		"大神ミオ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ #料理", //TAG
		"U", //RARE
		"スタートデッキ 赤 百鬼あやめ", //PRODUCT
		"◇", //COLOR
		"50", //HP
		"Spot", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>おにけもの会<br>自分の手札のホロメン1枚をアーカイブできる:自分のエールデッキの上から1枚を自分のDebutホロメンに送る。", //KEYWORD
		"◇<br>あやふぶみの「み」担当<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはBloomできない", //EXTRA
		"" //BAN
		],
	[
		"hSD02-012", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD02/hSD02-012_U.png", //SRC
		"いろはにほへっと あやふぶみ", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"スタートデッキ 赤 百鬼あやめ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、〈白上フブキ〉と〈大神ミオ〉と〈百鬼あやめ〉を好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD02-013", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD02/hSD02-013_C.png", //SRC
		"阿修羅&羅刹", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 赤 百鬼あやめ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このツールが付いているホロメンのアーツ+10。<br><br>◆1st以上の〈百鬼あやめ〉に付いていたら能力追加<br>このツールが付いているホロメンのアーツ+10。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD02-014", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD02/hSD02-014_C.png", //SRC
		"ぽよ余", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"#白上'sキャラクター", //TAG
		"C", //RARE
		"スタートデッキ 赤 百鬼あやめ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのHP+20。<br><br>◆〈百鬼あやめ〉に付いていたら能力追加<br>このマスコットが付いているホロメンがBloomした時、自分のデッキを1枚引く。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-104", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-104_C.png", //SRC
		"ふつうのパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 赤 百鬼あやめ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキから、Debutホロメン1枚を公開し、ステージに出す。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-108", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-108_U.png", //SRC
		"じゃあ敵だね", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"スタートデッキ 赤 百鬼あやめ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"相手のセンターホロメンとバックホロメン1人を交代させる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-016", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-016_C.png", //SRC
		"春先のどか", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 赤 百鬼あやめ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを3枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-017", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-017_C.png", //SRC
		"マネちゃん", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 赤 百鬼あやめ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに1枚以上なければ使えない。<br><br>自分の手札すべてをデッキに戻してシャッフルする。そして自分のデッキを5枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-018", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-018_C.png", //SRC
		"サブパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 赤 百鬼あやめ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキの上から5枚を見る。その中から、LIMITEDのサポートカード1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hY03-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY03-001_C.png", //SRC
		"赤エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 赤 百鬼あやめ", //PRODUCT
		"赤", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD03-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD03/hSD03-001_OC.png", //SRC
		"猫又おかゆ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OC", //RARE
		"スタートデッキ 青 猫又おかゆ", //PRODUCT
		"青", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:2]<br>ブルーマイク<br>[ターンに1回]このターンの間、自分の青センターホロメンのアーツ+20。", //SKILL
		"[ホロパワー:1]<br>バックショット<br>[ゲームに1回]自分のステージのホロメンが相手のバックホロメンにダメージを与えた時に使える:その相手のバックホロメン1人に特殊ダメージ50を与える。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD03-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD03/hSD03-002_C.png", //SRC
		"猫又おかゆ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ", //TAG
		"C", //RARE
		"スタートデッキ 青 猫又おかゆ", //PRODUCT
		"青", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>もぐもぐ~おかゆ~<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hSD03-003", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD03/hSD03-003_C.png", //SRC
		"猫又おかゆ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ", //TAG
		"C", //RARE
		"スタートデッキ 青 猫又おかゆ", //PRODUCT
		"青", //COLOR
		"70", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>お家にお邪魔します…!<br>自分のセンターホロメンが#ゲーマーズを持つ時、相手のセンターホロメンとバックホロメン1人に特殊ダメージ10を与える。ただし、ダウンしても相手のライフは減らない。", //KEYWORD
		"青<br>僕をお家に入れてください<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD03-004", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD03/hSD03-004_U.png", //SRC
		"猫又おかゆ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ", //TAG
		"U", //RARE
		"スタートデッキ 青 猫又おかゆ", //PRODUCT
		"青", //COLOR
		"80", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>僕と登校しよう…?<br>自分のデッキの上から1枚を公開できる:公開したカードがDebutホロメンかSpotホロメンの時、自分のエールデッキの上から1枚をこのホロメンに送る。そして公開したカードをデッキの下に戻す。", //KEYWORD
		"◇<br>学生猫<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD03-005", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD03/hSD03-005_C.png", //SRC
		"猫又おかゆ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ", //TAG
		"C", //RARE
		"スタートデッキ 青 猫又おかゆ", //PRODUCT
		"青", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>ぎゅ~ってしてよね♡<br>30", //ART1
		"青◇<br>えへへないたずら<br>50", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD03-006", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD03/hSD03-006_C.png", //SRC
		"猫又おかゆ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ #歌", //TAG
		"C", //RARE
		"スタートデッキ 青 猫又おかゆ", //PRODUCT
		"青", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"青<br>猫かぶり<br>30", //ART1
		"青◇<br>しゃー<br>40<br>このホロメンの青エール1枚をアーカイブできる:相手のセンターホロメンとバックホロメン1人に特殊ダメージ10を与える。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD03-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD03/hSD03-007_U.png", //SRC
		"猫又おかゆ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ", //TAG
		"U", //RARE
		"スタートデッキ 青 猫又おかゆ", //PRODUCT
		"青", //COLOR
		"110", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>また、たくさん笑ってよね!<br>自分のアーカイブのエール1枚を自分の#ゲーマーズを持つホロメンに送れる。", //KEYWORD
		"◇<br>全力で僕なりの歌、お届けします!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD03-008", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD03/hSD03-008_R.png", //SRC
		"猫又おかゆ", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ", //TAG
		"R", //RARE
		"スタートデッキ 青 猫又おかゆ", //PRODUCT
		"青", //COLOR
		"240", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>泥棒建設代表取締役 CEO<br>[センターポジション限定]自分のステージの[〈鷹嶺ルイ〉と〈大神ミオ〉と〈白上フブキ〉と〈ラプラス・ダークネス〉と〈戌神ころね〉]全員のアーツ+20。", //KEYWORD
		"青◇<br>いちばんえらい猫又おかゆ~<br>60", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hSD03-009", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD03/hSD03-009_RR.png", //SRC
		"猫又おかゆ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ", //TAG
		"RR", //RARE
		"スタートデッキ 青 猫又おかゆ", //PRODUCT
		"青", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"青◇<br>MOGMOG<br>60白+50", //ART1
		"青青◇◇<br>おかゆ~<br>100白+50<br>このホロメンの青エール2枚をアーカイブできる:相手のセンターホロメンとバックホロメン1人に特殊ダメージ30を与える。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD03-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD03/hSD03-010_U.png", //SRC
		"戌神ころね", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ", //TAG
		"U", //RARE
		"スタートデッキ 青 猫又おかゆ", //PRODUCT
		"◇", //COLOR
		"70", //HP
		"Spot", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>泥棒建設インターン<br>自分のセンターホロメンが〈猫又おかゆ〉の時、自分のデッキから、[マスコットかファン]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>おらよ~<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはBloomできない", //EXTRA
		"" //BAN
		],
	[
		"hSD03-011", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD03/hSD03-011_U.png", //SRC
		"ラプラス・ダークネス", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #シューター", //TAG
		"U", //RARE
		"スタートデッキ 青 猫又おかゆ", //PRODUCT
		"◇", //COLOR
		"60", //HP
		"Spot", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>泥棒建設農業大臣<br>10", //ART1
		"◇◇<br>絶対、食わせてみせるわ<br>20<br>自分の手札が2枚以下の時、手札が3枚になるまで、自分のデッキを引く。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはBloomできない", //EXTRA
		"" //BAN
		],
	[
		"hSD03-012", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD03/hSD03-012_U.png", //SRC
		"泥棒建設", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"スタートデッキ 青 猫又おかゆ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、〈猫又おかゆ〉と〈鷹嶺ルイ〉と〈大神ミオ〉と〈白上フブキ〉と〈ラプラス・ダークネス〉と〈戌神ころね〉を好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD03-013", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD03/hSD03-013_C.png", //SRC
		"おかにゃん", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 青 猫又おかゆ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンがセンターポジションかコラボポジションで受けるダメージ-10。<br><br>◆〈猫又おかゆ〉に付いていたら能力追加<br>このマスコットが付いてるホロメンの能力でエールをアーカイブする時、アーカイブする青エール1枚のかわりに、このマスコットをアーカイブできる。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD03-014", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD03/hSD03-014_C.png", //SRC
		"おにぎりゃー", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 青 猫又おかゆ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このファンが付いているホロメンのHP+10。<br><br>このファンは、自分の〈猫又おかゆ〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-105", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-105_U.png", //SRC
		"ペンライト", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"U", //RARE
		"スタートデッキ 青 猫又おかゆ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のホロパワー1枚をアーカイブしなければ使えない。<br><br>自分のエールデッキから、自分のホロメン1人と同色のエール1枚を公開し、自分のホロメンに送る。そしてエールデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP01-108", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-108_U.png", //SRC
		"じゃあ敵だね", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"スタートデッキ 青 猫又おかゆ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"相手のセンターホロメンとバックホロメン1人を交代させる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-016", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-016_C.png", //SRC
		"春先のどか", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 青 猫又おかゆ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを3枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-017", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-017_C.png", //SRC
		"マネちゃん", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 青 猫又おかゆ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに1枚以上なければ使えない。<br><br>自分の手札すべてをデッキに戻してシャッフルする。そして自分のデッキを5枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-019", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-019_C.png", //SRC
		"スゴイパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 青 猫又おかゆ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のエール1枚をアーカイブしなければ使えない。<br><br>自分のデッキから、Buzz以外の[1stホロメンか2ndホロメン]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hY04-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY04-001_C.png", //SRC
		"青エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"", //RARE
		"スタートデッキ 青 猫又おかゆ", //PRODUCT
		"青", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD04-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD04/hSD04-001_OC.png", //SRC
		"癒月ちょこ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OC", //RARE
		"スタートデッキ 紫 癒月ちょこ", //PRODUCT
		"紫", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:2]<br>パープルマイク<br>[ターンに1回]このターンの間、自分の紫センターホロメンのアーツ+20。", //SKILL
		"[ホロパワー:1]<br>カードチェンジ<br>[ゲームに1回]自分のデッキを2枚引いた後、手札1枚をアーカイブする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD04-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD04/hSD04-002_C.png", //SRC
		"癒月ちょこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #料理", //TAG
		"C", //RARE
		"スタートデッキ 紫 癒月ちょこ", //PRODUCT
		"紫", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>魔界の保健医<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hSD04-003", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD04/hSD04-003_C.png", //SRC
		"癒月ちょこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #料理", //TAG
		"C", //RARE
		"スタートデッキ 紫 癒月ちょこ", //PRODUCT
		"紫", //COLOR
		"60", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>グッイブニ~ング<br>自分の推しホロメンの色が紫の時、自分のデッキを1枚引く。", //KEYWORD
		"紫◇<br>マイキュ~トスチュ~デ~ンツ<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD04-004", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD04/hSD04-004_U.png", //SRC
		"癒月ちょこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #料理", //TAG
		"U", //RARE
		"スタートデッキ 紫 癒月ちょこ", //PRODUCT
		"紫", //COLOR
		"60", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>地獄盛りごはん<br>自分の手札1枚をアーカイブできる:自分のデッキから、#食べ物を持つイベント1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"紫<br>いっぱい食べてね♡<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD04-005", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD04/hSD04-005_C.png", //SRC
		"癒月ちょこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #料理", //TAG
		"C", //RARE
		"スタートデッキ 紫 癒月ちょこ", //PRODUCT
		"紫", //COLOR
		"140", //HP
		"1st", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"紫<br>おつかれいと……<br>20", //ART1
		"紫◇<br>あ~む(ﾁｭｯ)<br>40", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD04-006", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD04/hSD04-006_C.png", //SRC
		"癒月ちょこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #料理", //TAG
		"C", //RARE
		"スタートデッキ 紫 癒月ちょこ", //PRODUCT
		"紫", //COLOR
		"130", //HP
		"1st", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"紫◇<br>禁断のキッス<br>30<br>このアーツで相手のホロメンにダメージを与えた時、与えたダメージ10につき、このホロメンのHP10回復。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD04-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD04/hSD04-007_U.png", //SRC
		"癒月ちょこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #料理", //TAG
		"U", //RARE
		"スタートデッキ 紫 癒月ちょこ", //PRODUCT
		"紫", //COLOR
		"110", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ちょっこーん!<br>自分のアーカイブのLIMITED以外のイベント1枚を手札に戻せる。", //KEYWORD
		"◇◇<br>大好き!ちゅっ♡<br>30<br>自分のバックホロメン1人のHP20回復。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD04-008", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD04/hSD04-008_R.png", //SRC
		"癒月ちょこ", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #料理", //TAG
		"R", //RARE
		"スタートデッキ 紫 癒月ちょこ", //PRODUCT
		"紫", //COLOR
		"230", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"紫◇<br>がんばってつくったよ<br>40", //ART1
		"紫紫◇<br>召し上がれ<br>60+<br>自分のアーカイブの#食べ物を持つイベント1枚を手札に戻せる:このアーツ+20。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hSD04-009", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD04/hSD04-009_RR.png", //SRC
		"癒月ちょこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #料理", //TAG
		"RR", //RARE
		"スタートデッキ 紫 癒月ちょこ", //PRODUCT
		"紫", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"紫◇<br>33… 22… 11…<br>50緑+50", //ART1
		"紫紫◇<br>あくとっ<br>60+緑+50<br>このターンに自分が使っていたイベント1枚につき、このアーツ+40。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD04-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD04/hSD04-010_U.png", //SRC
		"大空スバル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生", //TAG
		"U", //RARE
		"スタートデッキ 紫 癒月ちょこ", //PRODUCT
		"紫", //COLOR
		"60", //HP
		"Spot", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ちよこーーッ!!<br>自分のセンターホロメンが〈癒月ちょこ〉の時、自分のアーカイブのエール1枚を自分のホロメンに送れる。", //KEYWORD
		"◇◇<br>地獄くじ引き、引かせるぞっ<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはBloomできない", //EXTRA
		"" //BAN
		],
	[
		"hSD04-011", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD04/hSD04-011_U.png", //SRC
		"姫森ルーナ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生", //TAG
		"U", //RARE
		"スタートデッキ 紫 癒月ちょこ", //PRODUCT
		"紫", //COLOR
		"60", //HP
		"Spot", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ちょこてんて~<br>自分のホロパワーを見る。その中から1枚を公開し、手札に加える。そして自分の手札1枚をホロパワーにする。", //KEYWORD
		"◇<br>んな~~~~~~~~<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはBloomできない", //EXTRA
		"" //BAN
		],
	[
		"hSD04-012", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD04/hSD04-012_U.png", //SRC
		"スバちょこルーナ", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"スタートデッキ 紫 癒月ちょこ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、〈大空スバル〉と〈癒月ちょこ〉と〈姫森ルーナ〉を好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD04-013", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD04/hSD04-013_C.png", //SRC
		"ちょこのオムライス", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"#食べ物", //TAG
		"C", //RARE
		"スタートデッキ 紫 癒月ちょこ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のホロメン1人を選ぶ。選んだホロメンのHP20回復。自分のステージに#料理を持つホロメンがいる時、さらに、このターンの間、選んだホロメンのアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD04-014", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD04/hSD04-014_C.png", //SRC
		"しょこら", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 紫 癒月ちょこ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのHP+20。<br><br>◆〈癒月ちょこ〉に付いていたら能力追加<br>このマスコットが付いているホロメンがBloomした時、このホロメンのHP20回復。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-104", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-104_C.png", //SRC
		"ふつうのパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 紫 癒月ちょこ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキから、Debutホロメン1枚を公開し、ステージに出す。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-106", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-106_U.png", //SRC
		"あとは任せた!", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"スタートデッキ 紫 癒月ちょこ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のセンターホロメンとお休みしていないバックホロメン1人を交代させる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD01-016", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-016_C.png", //SRC
		"春先のどか", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 紫 癒月ちょこ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを3枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-017", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-017_C.png", //SRC
		"マネちゃん", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 紫 癒月ちょこ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに1枚以上なければ使えない。<br><br>自分の手札すべてをデッキに戻してシャッフルする。そして自分のデッキを5枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-019", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-019_C.png", //SRC
		"スゴイパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 紫 癒月ちょこ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のエール1枚をアーカイブしなければ使えない。<br><br>自分のデッキから、Buzz以外の[1stホロメンか2ndホロメン]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hY05-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY05-001_C.png", //SRC
		"紫エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"", //RARE
		"スタートデッキ 紫 癒月ちょこ", //PRODUCT
		"紫", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-001_OSR.png", //SRC
		"白上フブキ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"白", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:2]<br>マスコット創造<br>[ターンに1回]自分のデッキから、マスコット1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SKILL
		"[ホロパワー:2]<br>フブキングダム<br>[ゲームに1回]自分の白ホロメンが相手のホロメンをダウンさせた時、自分のステージのマスコット2枚につき、サイコロを1回振れる:奇数が1回以上出たなら、相手のライフ-1。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-002_OSR.png", //SRC
		"パヴォリア・レイネ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"緑", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:2]<br>HALU<br>[ターンに1回]自分のホロメンの緑エール1枚をアーカイブすることで、自分のエールデッキから、エール1枚を公開し、自分のホロメンに送る。そしてエールデッキをシャッフルする。", //SKILL
		"[ホロパワー:2]<br>極彩色の宴<br>[ゲームに1回]このターンの間、自分のステージの#ID2期生を持つホロメン全員は、そのホロメンのエール1色につき、アーツ+20。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-003", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-003_OSR.png", //SRC
		"宝鐘マリン", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"赤", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:3]<br>Ahoy!<br>[ターンに1回]自分のこのターンにBloomした#3期生を持つホロメン1人を、自分の手札のホロメンを使ってもう1回Bloomさせる。", //SKILL
		"[ホロパワー:2]<br>出航~!<br>[ゲームに1回]相手のセンターホロメンかコラボホロメンどちらかに、自分のセンターホロメンの〈宝鐘マリン〉に重なっているホロメン1枚につき、特殊ダメージ50を与える。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-004", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-004_OSR.png", //SRC
		"沙花叉クロヱ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"青", //COLOR
		"6", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:1]<br>ぽえぽえぽえ~<br>[ターンに1回]自分のセンターホロメンが〈沙花叉クロヱ〉の時に使える:自分のデッキの上から3枚を見る。そのカードすべてを、アーカイブするか、好きな順でデッキの上に戻す。", //SKILL
		"[ホロパワー:3]<br>人生リセットボタン<br>[ゲームに1回]自分の手札を数えて、自分の[手札すべてとアーカイブのホロメンすべて]をデッキに戻してシャッフルする。そして手札からデッキに戻したカード1枚につき、自分のデッキを1枚引く。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-005", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-005_OSR.png", //SRC
		"紫咲シオン", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"紫", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:1]<br>ねえ゛え゛え゛え゛え゛え゛え゛<br>[ターンに1回]自分の〈紫咲シオン〉の能力でサイコロを振った時に使える:サイコロを1回振り直す。", //SKILL
		"[ホロパワー:2]<br>シオンのすごい魔法<br>[ゲームに1回]自分の紫センターホロメンがアーツを使った時に使える:相手のセンターホロメンに、相手のセンターホロメンのエール1枚につき、特殊ダメージ50を与える。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-006", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-006_OSR.png", //SRC
		"クレイジー・オリー", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"紫", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:2]<br>ゾンビ戦術<br>[ターンに1回]自分の#ID2期生を持つホロメン1人を、自分のアーカイブのホロメンを使ってBloomさせる。", //SKILL
		"[ホロパワー:2]<br>蘇るオリー<br>[ゲームに1回]自分のデッキを4枚引いた後、手札2枚をアーカイブする。その後、自分のホロメン1人を、自分のアーカイブのホロメンを使ってBloomできる。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-007_OSR.png", //SRC
		"森カリオペ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"紫", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:2]<br>サンプリング<br>[ターンに1回]自分の手札2枚をアーカイブすることで、アーカイブの#ENを持つホロメン2枚を手札に戻す。", //SKILL
		"[ホロパワー:2]<br>死神ラップ<br>[ゲームに1回]自分のセンターホロメンが〈森カリオペ〉の時に使える:このターンの間、自分の〈森カリオペ〉1人は、アーツを使った後、同じアーツをもう1回使う。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-008", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-008_C.png", //SRC
		"白上フブキ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #ゲーマーズ #ケモミミ #絵", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"白", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>こんこんきーつね!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP02-009", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-009_U.png", //SRC
		"白上フブキ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #ゲーマーズ #ケモミミ #絵", //TAG
		"U", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"白", //COLOR
		"80", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>おはこんきーつね!<br>[コラボポジション限定]自分のマスコットが付いているホロメン全員のアーツ+10。", //KEYWORD
		"白<br>おつこーんでしたー<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-010_C.png", //SRC
		"白上フブキ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #ゲーマーズ #ケモミミ #絵", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"白", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"白<br>キンモクセイの花フブキ<br>40", //ART1
		"白◇<br>Thank You Friends♥<br>60", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-011", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-011_U.png", //SRC
		"白上フブキ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #ゲーマーズ #ケモミミ #絵", //TAG
		"U", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"白", //COLOR
		"120", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>白上から目をそらしちゃ<br>自分のデッキから、#白上'sキャラクターを持つカード1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>ダメですよっ!<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-012", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-012_R.png", //SRC
		"白上フブキ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #ゲーマーズ #ケモミミ #絵", //TAG
		"R", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"白", //COLOR
		"100", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ちょっと動かしますね<br>自分のステージのマスコット1枚を、自分のホロメンに付け替えられる。", //KEYWORD
		"白◇<br>力をかしてくださいね<br>50+<br>このターンの間、自分のマスコットが付いている[センターホロメンとコラボホロメン]のアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-013", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-013_RR.png", //SRC
		"白上フブキ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #ゲーマーズ #ケモミミ #絵", //TAG
		"RR", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"白", //COLOR
		"180", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>みんなと一緒!<br>このホロメンは、異なるカード名のマスコットを2枚まで付けられる。", //KEYWORD
		"白白◇<br>マスコットたちの饗宴<br>80+紫+50<br>自分のステージのマスコット1枚につき、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-014", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-014_C.png", //SRC
		"白銀ノエル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #お酒", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"白", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>こんまっする~!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP02-015", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-015_C.png", //SRC
		"白銀ノエル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #お酒", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"白", //COLOR
		"180", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>おはまっする~!<br>30", //ART1
		"白◇<br>おつまっする~<br>60", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-016", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-016_U.png", //SRC
		"白銀ノエル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #お酒", //TAG
		"U", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"白", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ノエちゃんの勇姿……<br>DebutからBloomした時、自分のデッキから、#3期生を持つ[Debutホロメンか1stホロメンかSpotホロメン]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇◇<br>目に焼き付けるんだゾ♡<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-017", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-017_RR.png", //SRC
		"白銀ノエル", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #お酒", //TAG
		"RR", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"白", //COLOR
		"260", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇◇<br>ゆるふわ脳筋女騎士<br>50", //ART1
		"白◇◇<br>3期生ぱわー<br>60+<br>[コラボポジション限定]自分のステージのこのホロメン以外の#3期生を持つホロメン1人につき、このアーツ+20。ただし、数える人数は4人まで。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP02-018", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-018_C.png", //SRC
		"パヴォリア・レイネ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID2期生 #トリ #絵", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"緑", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>ペルハティアン!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP02-019", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-019_U.png", //SRC
		"パヴォリア・レイネ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID2期生 #トリ #絵", //TAG
		"U", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"緑", //COLOR
		"60", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>友達をHALUにさせる方法<br>自分のアーカイブのエール1枚を自分のホロメンに送れる。", //KEYWORD
		"◇<br>Very Easy!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-020", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-020_C.png", //SRC
		"パヴォリア・レイネ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID2期生 #トリ #絵", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"緑", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"緑◇<br>Royal Halu Sleepover<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-021", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-021_U.png", //SRC
		"パヴォリア・レイネ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID2期生 #トリ #絵", //TAG
		"U", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"緑", //COLOR
		"120", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>心を込めて歌って、踊ります。<br>自分のステージのエール1色につき、自分のホロメン1人のHP10回復。", //KEYWORD
		"◇<br>だから見ててね!大好き!<br>20<br>自分のアーカイブのエール1枚を自分のホロメンに送れる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-022", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-022_R.png", //SRC
		"パヴォリア・レイネ", //NAME
		"ホロメン", //TYPE
		"ホロメン", //TYPE2
		"#ID #ID2期生 #トリ #絵", //TAG
		"R", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"緑", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>What AreYou Waiting For?<br>自分のデッキから、〈Tatang〉1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"緑◇<br>Spicy Night<br>40+<br>自分のステージにエールが2色以上ある時、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-023", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-023_RR.png", //SRC
		"パヴォリア・レイネ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID2期生 #トリ #絵", //TAG
		"RR", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"緑", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>Kanjeng<br>自分のエールデッキから、エール1枚を公開し、自分のホロメンに送る。そしてエールデッキをシャッフルする。", //KEYWORD
		"緑◇◇◇<br>孔雀の舞<br>100+白+50<br>自分のステージのエール1色につき、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-024", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-024_C.png", //SRC
		"大神ミオ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ #料理", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"緑", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>うちうち、うちだよ~大神ミオだよ~<br>10<br>自分のステージのエール1枚を、自分の#JPを持つホロメンに付け替えられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP02-025", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-025_C.png", //SRC
		"大神ミオ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ #料理", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"緑", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>おはみぉーん<br>30", //ART1
		"緑◇<br>おつみぉーん<br>50", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-026", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-026_U.png", //SRC
		"大神ミオ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ #料理", //TAG
		"U", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"緑", //COLOR
		"100", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>アイドルとして成長した姿<br>自分のエールデッキから、自分のステージの#ゲーマーズを持つホロメン1人と同色のエール1枚を公開し、自分のホロメンに送る。そしてエールデッキをシャッフルする。", //KEYWORD
		"◇<br>今年も見守っててね!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-027", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-027_RR.png", //SRC
		"大神ミオ", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ #料理", //TAG
		"RR", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"緑", //COLOR
		"240", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"緑◇<br>タロットの導き<br>60+<br>自分のデッキの上から1枚をアーカイブできる:アーカイブしたカードが、ホロメンの時、このアーツ+20。サポートカードの時、このアーツ+50。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP02-028", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-028_C.png", //SRC
		"宝鐘マリン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #絵 #海", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"赤", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>宝鐘海賊団船長の宝鐘マリンですぅー!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP02-029", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-029_U.png", //SRC
		"宝鐘マリン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #絵 #海 #お酒", //TAG
		"U", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"赤", //COLOR
		"70", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>マリンと宅飲み<br>相手のコラボホロメンに特殊ダメージ20を与える。", //KEYWORD
		"赤◇<br>マリン“船長”だろぉぉん!?<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-030", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-030_C.png", //SRC
		"宝鐘マリン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #絵 #海", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"赤", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"赤<br>船長、何されちゃうのかな?<br>40", //ART1
		"赤◇<br>もう、どスケベ♥<br>60", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-031", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-031_U.png", //SRC
		"宝鐘マリン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #絵 #海", //TAG
		"U", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"赤", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>キミたちの声が船長の支えです!<br>相手のコラボホロメンに特殊ダメージ20を与える。", //KEYWORD
		"◇<br>いっしょに出航しましょう!(健全)<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-032", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-032_R.png", //SRC
		"宝鐘マリン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #絵 #海", //TAG
		"R", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"赤", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>宝鐘の海賊団<br>自分のデッキから、〈宝鐘マリン〉1枚を公開し、手札に加える。そしてデッキをシャッフルする。自分のブルームエフェクト「宝鐘の海賊団」はターンに1回しか使えない。", //KEYWORD
		"◇◇<br>ヨーソロー<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-033", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-033_RR.png", //SRC
		"宝鐘マリン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #絵 #海", //TAG
		"RR", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"赤", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ゴシッククィーン<br>自分のアーカイブのホロメン1枚を手札に戻せる。その後、このホロメンに重なっているホロメンが3枚以上の時、相手のセンターホロメンかコラボホロメンに特殊ダメージ50を与える。", //KEYWORD
		"赤◇◇<br>キミたち~? 船長、かわいい?<br>80+紫+50<br>このホロメンに重なっているホロメン1枚につき、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-034", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-034_RR.png", //SRC
		"百鬼あやめ", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #シューター", //TAG
		"RR", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"赤", //COLOR
		"250", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"赤◇<br>余は草<br>50", //ART1
		"赤◇◇<br>オーガニックショット<br>80<br>このホロメンにツールかマスコットが付いている時、相手のセンターホロメンかコラボホロメンに特殊ダメージ30を与える。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP02-035", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-035_C.png", //SRC
		"沙花叉クロヱ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #海", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"青", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>ばっくばっくばく~ん<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP02-036", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-036_U.png", //SRC
		"沙花叉クロヱ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #海", //TAG
		"U", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"青", //COLOR
		"60", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>掃除屋でインターン<br>自分のデッキの上から3枚を見る。その中から、#秘密結社holoxを持つ2ndホロメン1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //KEYWORD
		"◇<br>吐いて捨てるような現実を!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-037", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-037_C.png", //SRC
		"沙花叉クロヱ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #海", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"青", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"青◇<br>ふたりじめビーチ<br>60", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-038", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-038_U.png", //SRC
		"沙花叉クロヱ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #海", //TAG
		"U", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"青", //COLOR
		"110", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>君の心をばっくばっくばく~んしちゃうぞ♡<br>自分のエールデッキの上から3枚を見る。その中から、エール1枚を公開し、自分のホロメンに送る。そして残ったエールを好きな順でエールデッキの下に戻す。", //KEYWORD
		"◇<br>(ここ喜ぶ所です)<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-039", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-039_R.png", //SRC
		"沙花叉クロヱ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #海", //TAG
		"R", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"青", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>ぷいぷいぷい~<br>[ターンに1回]このホロメンのアーツ「ホロックスロット」でカードを公開した時、公開したサポートカード1枚を、アーカイブするかわりに手札に加えられる。", //KEYWORD
		"青◇<br>ホロックスロット<br>20+<br>自分のデッキの上から3枚を公開できる:公開したホロメン1枚につき、このアーツ+20。そして公開したカードをアーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-040", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-040_RR.png", //SRC
		"沙花叉クロヱ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #海", //TAG
		"RR", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"青", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>最高に激アツ~<br>[ターンに1回]このホロメンのアーツ「ホロックスロット」でカードを公開した時、公開したカード3枚が同じBloomレベルのホロメンなら、相手のライフ-1。", //KEYWORD
		"青青◇<br>ホロックスロット<br>100+白+50<br>自分のデッキの上から3枚を公開できる:公開したホロメン1枚につき、このアーツ+20。そして公開したカードをアーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-041", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-041_RR.png", //SRC
		"猫又おかゆ", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ #歌", //TAG
		"RR", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"青", //COLOR
		"230", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>毒の愛<br>[センターポジション限定]自分のステージの〈猫又おかゆ〉全員が相手のセンターホロメンに与える特殊ダメージ+20。", //KEYWORD
		"青◇◇ぽいずん猫<br>50<br>このホロメンの青エール1枚をアーカイブできる:相手のセンターホロメンとバックホロメン1人に特殊ダメージ20を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP02-042", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-042_C.png", //SRC
		"紫咲シオン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"紫", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>どうも~<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP02-043", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-043_U.png", //SRC
		"紫咲シオン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生", //TAG
		"U", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"紫", //COLOR
		"50", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>魔法見せてあげる<br>サイコロを1回振れる:4以上の時、自分のデッキから、#魔法を持つカード1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"紫<br>一緒に行こう<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-044", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-044_C.png", //SRC
		"紫咲シオン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #ケモミミ", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"紫", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>照れくさ<br>30", //ART1
		"紫◇<br>やだ、もー<br>60", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-045", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-045_U.png", //SRC
		"紫咲シオン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生", //TAG
		"U", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"紫", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>久しぶりの全体ライブーっ!!<br>自分のデッキの上から3枚を見る。その中から、[青ホロメンか紫ホロメン]1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //KEYWORD
		"◇<br>最高にハッピーです!!<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-046", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-046_R.png", //SRC
		"紫咲シオン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生", //TAG
		"R", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"紫", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>入れ替えの魔法<br>自分の手札1枚をアーカイブできる:自分のアーカイブの#魔法を持つカード1枚を手札に戻す。", //KEYWORD
		"紫紫<br>チェンジ・ザ・エール<br>30<br>サイコロを1回振れる:5以上の時、相手のステージのエール1枚を、相手のホロメンに付け替える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-047", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-047_RR.png", //SRC
		"紫咲シオン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生", //TAG
		"RR", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"紫", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>いたずらの魔法<br>サイコロを1回振れる:4以上の時、相手のステージのエール1枚を、相手のホロメンに付け替える。", //KEYWORD
		"紫紫◇<br>ヴァイオレットマジック<br>80緑+50<br>相手のセンターホロメンとコラボホロメンに、相手のセンターホロメンのエール1枚につき、特殊ダメージ20を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-048", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-048_C.png", //SRC
		"クレイジー・オリー", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID2期生 #語学", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"紫", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>ゾンばんは!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP02-049", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-049_U.png", //SRC
		"クレイジー・オリー", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID2期生 #語学", //TAG
		"U", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"紫", //COLOR
		"60", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>オリーがいつも見てるよ<br>自分のデッキを1枚引いた後、手札1枚をアーカイブする。", //KEYWORD
		"◇<br>おつクレイジー!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-050", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-050_C.png", //SRC
		"クレイジー・オリー", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID2期生 #語学", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"紫", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>君を大好きな後輩<br>20", //ART1
		"紫◇<br>きゃ~!先輩ごめ~ん!<br>60", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-051", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-051_U.png", //SRC
		"クレイジー・オリー", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID2期生 #語学", //TAG
		"U", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"紫", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>限界化!!<br>自分の#ID2期生を持つDebutホロメン1人を、自分のアーカイブのホロメンを使ってBloomできる。自分のブルームエフェクト「限界化!!」はターンに1回しか使えない。", //KEYWORD
		"◇<br>推しを見て叫びまくるぞ!!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-052", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-052_R.png", //SRC
		"クレイジー・オリー", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID2期生 #語学", //TAG
		"R", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"紫", //COLOR
		"120", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>真実一路<br>自分のデッキを1枚引く。", //KEYWORD
		"◇◇<br>正義の名の下に、儂は<br>40+<br>このホロメンに紫以外のエールが付いている時、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-053", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-053_RR.png", //SRC
		"クレイジー・オリー", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID2期生 #語学", //TAG
		"RR", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"紫", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>蘇りしゾンビ<br>自分の手札2枚をアーカイブできる:このターンの間、このホロメンのアーツ+40。", //KEYWORD
		"紫◇◇<br>計算された戦術<br>100+黄+50<br>自分のステージに#ID2期生を持つ2ndホロメンが2人以上いる時、このアーツ+40。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-054", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-054_C.png", //SRC
		"森カリオペ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #歌", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"紫", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>グリム・リーパーの第一弟子<br>30+<br>自分のアーカイブにホロメンがある時、このアーツ+10。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP02-055", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-055_U.png", //SRC
		"森カリオペ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #歌", //TAG
		"U", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"紫", //COLOR
		"80", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ショータイム<br>自分の手札のホロメン1枚をアーカイブできる:このターンの間、自分のステージの#Mythを持つホロメン1人のアーツ+20。", //KEYWORD
		"紫紫<br>マイステージ<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-056", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-056_C.png", //SRC
		"森カリオペ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #歌", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"紫", //COLOR
		"110", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"紫<br>Cash-Money<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-057", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-057_U.png", //SRC
		"森カリオペ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #歌", //TAG
		"U", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"紫", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>みんなで作る最高のfes<br>自分の手札の同じタグを持つホロメン2枚をアーカイブできる:自分のデッキを2枚引く。", //KEYWORD
		"紫◇<br>一緒にブチアガろうぜ!<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-058", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-058_R.png", //SRC
		"森カリオペ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #歌", //TAG
		"R", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"紫", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>What's up?<br>自分のアーカイブの[〈森カリオペの鎌〉か〈Death-sensei〉]1枚を手札に戻せる。", //KEYWORD
		"紫◇<br>Dead Beat<br>30+<br>このホロメンにツールかマスコットが付いている時、このアーツ+30。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-059", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-059_RR.png", //SRC
		"森カリオペ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #歌", //TAG
		"RR", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"紫", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>Soul Voice<br>自分のデッキから、カード1枚を公開し、アーカイブする。そしてデッキをシャッフルする。", //KEYWORD
		"紫紫◇<br>Featuring Myth<br>80+青+50<br>自分のアーカイブに#Mythを持つホロメンが、4枚以上ある時、このアーツ+40。8枚以上ある時、さらに、このアーツ+40。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-060", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-060_R.png", //SRC
		"癒月ちょこ", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #料理", //TAG
		"R", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"紫", //COLOR
		"240", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>誘惑の視線<br>自分のバックホロメン1人のHP50回復できる:相手のセンターホロメンに、回復したダメージ10につき、特殊ダメージ10を与える。", //KEYWORD
		"紫◇◇<br>隠しきれない魅力<br>80", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP02-061", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-061_C.png", //SRC
		"一伊那尓栖", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #絵 #海", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"紫", //COLOR
		"140", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>WAH!<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP02-062", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-062_C.png", //SRC
		"一伊那尓栖", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #絵 #海", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"紫", //COLOR
		"180", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"紫紫<br>君とタコグラム<br>60", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-063", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-063_U.png", //SRC
		"一伊那尓栖", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #絵 #海", //TAG
		"U", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"紫", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>みんな「WAH」の準備はいいかー!<br>自分の#Mythを持つホロメン1人のHP20回復。", //KEYWORD
		"◇<br>楽しんでいこう!!!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-064", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-064_RR.png", //SRC
		"一伊那尓栖", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #絵 #海", //TAG
		"RR", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"紫", //COLOR
		"250", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"紫◇<br>アルカイックスマイル<br>60+<br>自分のアーカイブに#Mythを持つホロメンが、5枚以上ある時、このホロメンのエール1枚を、自分の他のホロメンに付け替えられる。10枚以上ある時、さらに、このアーツ+50。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP02-065", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-065_C.png", //SRC
		"ネリッサ・レイヴンクロフト", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #歌 #トリ", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"紫", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>Hiya darlings!<br>30+<br>このホロメンに赤エールが付いている時、このアーツ+10。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP02-066", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-066_C.png", //SRC
		"ネリッサ・レイヴンクロフト", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #歌 #トリ", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"紫", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>良い響きですね<br>30", //ART1
		"紫◇<br>アイドルソングというものは<br>60", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-067", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-067_U.png", //SRC
		"ネリッサ・レイヴンクロフト", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #歌 #トリ", //TAG
		"U", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"紫", //COLOR
		"120", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ネリッサとお茶会<br>自分のデッキの上から3枚を見る。その中から、#歌を持つホロメン1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //KEYWORD
		"◇<br>コーヒーよりも紅茶です<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-068", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-068_R.png", //SRC
		"ネリッサ・レイヴンクロフト", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #歌 #トリ", //TAG
		"R", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"紫", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>音の魔人<br>このターンの間、自分の#歌を持つ[センターホロメンとコラボホロメン]のアーツ+30。", //KEYWORD
		"紫◇◇<br>歌に宿りし愛情<br>80黄+50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-069", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-069_R.png", //SRC
		"魔法少女みこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ホロウィッチ #0期生 #魔法", //TAG
		"R", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"◇", //COLOR
		"60", //HP
		"Spot", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>みんなの願いを咲かせる祈り!<br>サイコロを1回振れる:奇数の時、自分のエールデッキから、[赤エールか青エール]1枚を公開し、自分のバックホロメンに送る。そしてエールデッキをシャッフルする。", //KEYWORD
		"◇<br>『巫女』の『ホロ』!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはBloomできない", //EXTRA
		"" //BAN
		],
	[
		"hBP02-070", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-070_R.png", //SRC
		"魔法少女かなた", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ホロウィッチ #4期生 #魔法", //TAG
		"R", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"◇", //COLOR
		"60", //HP
		"Spot", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>この手を差し伸べ、つかんで握る!<br>サイコロを1回振れる:奇数の時、自分のエールデッキから、[白エールか緑エール]1枚を公開し、自分のバックホロメンに送る。そしてエールデッキをシャッフルする。", //KEYWORD
		"◇<br>『天使』の『ホロ』!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはBloomできない", //EXTRA
		"" //BAN
		],
	[
		"hBP02-071", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-071_R.png", //SRC
		"魔法少女ルーナ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ホロウィッチ #4期生 #魔法", //TAG
		"R", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"◇", //COLOR
		"60", //HP
		"Spot", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>甘~い幸せ、おすそわけ!<br>サイコロを1回振れる:奇数の時、自分のエールデッキから、[紫エールか黄エール]1枚を公開し、自分のバックホロメンに送る。そしてエールデッキをシャッフルする。", //KEYWORD
		"◇<br>『姫』の『ホロ』!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはBloomできない", //EXTRA
		"" //BAN
		],
	[
		"hBP02-072", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-072_R.png", //SRC
		"魔法少女シオン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ホロウィッチ #2期生 #魔法", //TAG
		"R", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"◇", //COLOR
		"70", //HP
		"Spot", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>眠れる神秘を我が物に!<br>サイコロを1回振れる:偶数の時、自分のデッキから、イベント1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>『魔女』の『ホロ』!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはBloomできない", //EXTRA
		"" //BAN
		],
	[
		"hBP02-073", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-073_R.png", //SRC
		"魔法少女マリン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ホロウィッチ #3期生 #魔法", //TAG
		"R", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"◇", //COLOR
		"70", //HP
		"Spot", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>きらめくお宝、ロックオン!<br>サイコロを1回振れる:偶数の時、自分のデッキから、ファン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>『海賊』の『ホロ』!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはBloomできない", //EXTRA
		"" //BAN
		],
	[
		"hBP02-074", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-074_R.png", //SRC
		"魔法少女クロヱ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ホロウィッチ #秘密結社holoX #魔法", //TAG
		"R", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"◇", //COLOR
		"70", //HP
		"Spot", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>荒波をゆく奔放の牙!<br>サイコロを1回振れる:偶数の時、自分のデッキから、ツール1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>『シャチ』の『ホロ』!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはBloomできない", //EXTRA
		"" //BAN
		],
	[
		"hBP02-075", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-075_U.png", //SRC
		"アイドルサインペン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、#絵を持つホロメンを好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP02-076", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-076_C.png", //SRC
		"カスタムパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分の手札のDebutホロメン1枚を公開し、デッキの下に戻す。自分のデッキから、戻したホロメンと同じカード名のBuzz以外の1stホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-077", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-077_C.png", //SRC
		"レトロパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のライフが3以下でなければ使えない。<br><br>自分のアーカイブのホロメン1枚を手札に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP02-078", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-078_U.png", //SRC
		"かなた建設", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、〈天音かなた〉と〈AZKi〉と〈沙花叉クロヱ〉を好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP02-079", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-079_U.png", //SRC
		"爆発の魔法", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"#魔法", //TAG
		"U", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"相手のセンターホロメンかコラボホロメンに特殊ダメージ20を与える。ただし、ダウンしても相手のライフは減らない。自分の#魔法を持つイベントはターンに1回しか使えない。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-080", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-080_U.png", //SRC
		"秘密結社holoX", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、#秘密結社holoxを持つホロメンを好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP02-081", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-081_U.png", //SRC
		"ホロライブ インドネシア2期生", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、#ID2期生を持つホロメンを好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP02-082", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-082_U.png", //SRC
		"ホロライブゲーマーズ", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、#ゲーマーズを持つホロメンを好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP02-083", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-083_U.png", //SRC
		"魔法のタンス", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"#魔法", //TAG
		"U", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のホロパワー1枚をアーカイブしなければ使えない。<br><br>自分のアーカイブの紫エール1枚を、自分の〈紫咲シオン〉に送る。自分の#魔法を持つイベントはターンに1回しか使えない。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-084", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-084_U.png", //SRC
		"みっころね24", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを2枚引き、サイコロを1回振る:3か5か6の時、自分のデッキから、Debutホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。2か4の時、自分のデッキを1枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP02-085", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-085_U.png", //SRC
		"HOLOLIVE FANTASY", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、#3期生を持つホロメンを好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP02-086", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-086_C.png", //SRC
		"ホロスパークリング", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■このツールが付いているホロメンのアーツ+20。<br>■このツールが付いている#お酒を持たないホロメンが受けるダメージ+10。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-087", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-087_C.png", //SRC
		"紫咲シオンの魔法のステッキ", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"#魔法", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このツールが付いているホロメンのアーツ+10。<br><br>◆1st以上の〈紫咲シオン〉に付いていたら能力追加<br>このツールが付いているホロメンがセンターホロメンの時、自分の推しスキル「ねえ゛え゛え゛え゛え゛え゛え゛」の[ターンに1回]を[ターンに2回]に変更する。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-088", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-088_U.png", //SRC
		"森カリオペの鎌", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このツールが付いているホロメンのアーツ+10。<br><br>◆1st以上の〈森カリオペ〉に付いていたら能力追加<br>このツールをホロメンに手札から付けた時、自分のデッキの上から1枚をアーカイブする。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-089", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-089_C.png", //SRC
		"おるやんけ", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"#白上'sキャラクター", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのHP+20。<br><br>◆〈白上フブキ〉に付いていたら能力追加<br>このマスコットが付いているホロメンがコラボした時、自分のデッキを1枚引く。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-090", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-090_C.png", //SRC
		"ネジマキツネ", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"#白上'sキャラクター", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのHP+20。<br><br>◆〈白上フブキ〉に付いていたら能力追加<br>このマスコットが付いているホロメンがダウンした時、このホロメンのエール1枚を、自分の他のホロメンに付け替える。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-091", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-091_C.png", //SRC
		"フブチュン", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"#白上'sキャラクター", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのHP+20。<br><br>◆〈白上フブキ〉に付いていたら能力追加<br>このマスコットが付いているホロメンがコラボした時、自分のアーカイブのマスコット1枚を手札に戻せる。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-092", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-092_U.png", //SRC
		"フブラ", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"#白上'sキャラクター", //TAG
		"U", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのHP+20。<br><br>◆〈白上フブキ〉に付いていたら能力追加<br>[ターンに1回]自分のメインステップで、自分のホロメンのエール2枚をアーカイブできる:このターンの間、このホロメンのアーツ+50。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-093", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-093_C.png", //SRC
		"ミテイル", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"#白上'sキャラクター", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのHP+20。<br><br>◆〈白上フブキ〉に付いていたら能力追加<br>[バックポジション限定]このマスコットが付いているホロメンは相手からダメージを受けない。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-094", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-094_C.png", //SRC
		"Tatang", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのアーツ+10。<br><br>◆〈パヴォリア・レイネ〉に付いていたら能力追加<br>このマスコットが付いているホロメンのHP+30。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-095", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-095_C.png", //SRC
		"ドクロくん", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのアーツ+10。<br><br>◆〈宝鐘マリン〉に付いていたら能力追加<br>[センターポジション限定]このマスコットが付いているホロメンがBloomした時、自分のデッキを1枚引く。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-096", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-096_C.png", //SRC
		"イヌ", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのアーツ+10。<br><br>◆〈沙花叉クロヱ〉に付いていたら能力追加<br>このマスコットが付いているホロメンが相手のホロメンをダウンさせた時、自分のアーカイブのエール1枚を、自分の#秘密結社holoxを持つホロメンに送れる。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-097", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-097_C.png", //SRC
		"UDIN", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのアーツ+10。<br><br>◆〈クレイジー・オリー〉に付いていたら能力追加<br>このマスコットが付いているホロメンがBloomした時、自分のデッキを1枚引いた後、手札1枚をアーカイブする。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-098", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-098_C.png", //SRC
		"Death-sensei", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのHP+20。<br><br>◆〈森カリオペ〉に付いていたら能力追加<br>このマスコットが付いているホロメンのアーツに必要なエールの色すべてを無色にする。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-099", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-099_C.png", //SRC
		"すこん部", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"#白上'sキャラクター", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このファンが付いているホロメンのHP+10。<br><br>このファンは、自分の〈白上フブキ〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-100", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-100_C.png", //SRC
		"白銀聖騎士団", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このファンが付いているホロメンが受けるダメージ-10。<br><br>このファンは、自分の〈白銀ノエル〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-101", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-101_C.png", //SRC
		"ミオファ", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"相手のターンで、このファンが付いているホロメンがダウンした時、自分のデッキを1枚引く。<br><br>このファンは、自分の〈大神ミオ〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-102", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-102_C.png", //SRC
		"塩っ子", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■このファンが付いているホロメンのアーツ+10。<br>■このファンが付いているホロメンがダメージを受ける時、このファンをアーカイブする。<br><br>このファンは、自分の〈紫咲シオン〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hY01-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY01-001_C.png", //SRC
		"白エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"白", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hY02-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY02-001_C.png", //SRC
		"緑エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"緑", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hY03-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY03-001_C.png", //SRC
		"赤エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"赤", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hY04-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY04-001_C.png", //SRC
		"青エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"青", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hY05-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY05-001_C.png", //SRC
		"紫エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"", //RARE
		"ブースターパック「クインテットスペクトラム」", //PRODUCT
		"紫", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD05-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD05/hSD05-001_OC.png", //SRC
		"轟はじめ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OC", //RARE
		"スタートデッキ 白 轟はじめ", //PRODUCT
		"白", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>ホワイトマイク<br>[ターンに1回]このターンの間、自分の白センターホロメンのアーツ+20。", //SKILL
		"[ホロパワー:-1]<br>クイックガード<br>[ゲームに1回]相手のターンで、自分の白ホロメンが相手からダメージを受ける時に使える:そのホロメン1人が受けるダメージ-20。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD05-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD05/hSD05-002_C.png", //SRC
		"轟はじめ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #ベイビー", //TAG
		"C", //RARE
		"スタートデッキ 白 轟はじめ", //PRODUCT
		"白", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>ぶんぶんぶーん!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hSD05-003", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD05/hSD05-003_C.png", //SRC
		"轟はじめ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #ベイビー", //TAG
		"C", //RARE
		"スタートデッキ 白 轟はじめ", //PRODUCT
		"白", //COLOR
		"60", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>こんちくわ<br>このターンの間、自分の#ReGLOSSを持つセンターホロメンのアーツ+10。", //KEYWORD
		"◇<br>お洒落番長<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD05-004", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD05/hSD05-004_U.png", //SRC
		"轟はじめ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #ベイビー", //TAG
		"U", //RARE
		"スタートデッキ 白 轟はじめ", //PRODUCT
		"白", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"白◇<br>ReGLOSSの番長<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD05-005", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD05/hSD05-005_C.png", //SRC
		"轟はじめ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #ベイビー", //TAG
		"白", //RARE
		"スタートデッキ 白 轟はじめ", //PRODUCT
		"白", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"白<br>夜路紫駆!<br>40", //ART1
		"◇◇<br>うぃー!<br>60", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD05-006", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD05/hSD05-006_C.png", //SRC
		"轟はじめ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #ベイビー", //TAG
		"C", //RARE
		"スタートデッキ 白 轟はじめ", //PRODUCT
		"白", //COLOR
		"100", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>足取り軽め、轟はじめ<br>30", //ART1
		"白◇<br>ありあとりゃあすっ<br>50+<br>自分のステージに異なるカード名の#ReGLOSSを持つホロメンが3人以上いる時、このアーツ+20。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD05-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD05/hSD05-007_U.png", //SRC
		"轟はじめ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #ベイビー", //TAG
		"U", //RARE
		"スタートデッキ 白 轟はじめ", //PRODUCT
		"白", //COLOR
		"120", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>宇宙一の番長を目指すなんでも屋<br>自分のデッキを1枚引く。", //KEYWORD
		"◇<br>度胸、愛嬌、最強<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD05-008", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD05/hSD05-008_R.png", //SRC
		"轟はじめ", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #ベイビー", //TAG
		"R", //RARE
		"スタートデッキ 白 轟はじめ", //PRODUCT
		"白", //COLOR
		"230", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"白白<br>……なんか、番長っぽくなってきたかも!<br>50<br>このターンの間、自分のステージの#ReGLOSSを持つDebutホロメン1人のアーツ+40。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hSD05-009", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD05/hSD05-009_RR.png", //SRC
		"轟はじめ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #ベイビー", //TAG
		"RR", //RARE
		"スタートデッキ 白 轟はじめ", //PRODUCT
		"白", //COLOR
		"180", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ダンスでこの世界に彩を!<br>自分のデッキから、#ReGLOSSを持つ[Debutホロメンか1stホロメン]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"白白◇<br>滅紫の雷<br>80+紫+50<br>自分のステージに〈轟はじめ〉以外の#ReGLOSSを持つホロメンがいる時、このアーツ+30。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD05-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD05/hSD05-010_U.png", //SRC
		"儒烏風亭らでん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #お酒", //TAG
		"U", //RARE
		"スタートデッキ 白 轟はじめ", //PRODUCT
		"緑", //COLOR
		"80", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>ちょいと一席<br>20<br>自分のアーカイブのエール1枚を、自分の#ReGLOSSを持つホロメンに送れる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD05-011", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD05/hSD05-011_U.png", //SRC
		"一条莉々華", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #料理", //TAG
		"U", //RARE
		"スタートデッキ 白 轟はじめ", //PRODUCT
		"赤", //COLOR
		"70", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>任せておきなさい!<br>自分のセンターホロメンが#ReGLOSSを持つ時、自分の手札が5枚以下なら、自分のデッキを1枚引く。", //KEYWORD
		"◇<br>社長の推し事<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD05-012", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD05/hSD05-012_U.png", //SRC
		"火威青", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #絵", //TAG
		"U", //RARE
		"スタートデッキ 白 轟はじめ", //PRODUCT
		"青", //COLOR
		"70", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ドーンッ!<br>相手のセンターホロメンかバックホロメン1人に特殊ダメージ10を与える。", //KEYWORD
		"◇<br>世界一かわいいよ<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD05-013", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD05/hSD05-013_U.png", //SRC
		"音乃瀬奏", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #歌", //TAG
		"U", //RARE
		"スタートデッキ 白 轟はじめ", //PRODUCT
		"黄", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>クレッシェンドな日々<br>自分のステージのエール1枚を、このホロメン以外の自分のホロメンに付け替えられる。", //KEYWORD
		"◇<br>ガハw<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD05-014", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD05/hSD05-014_C.png", //SRC
		"ばんぺん", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 白 轟はじめ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのアーツ+10。<br><br>◆〈轟はじめ〉に付いていたら能力追加<br>このマスコットが付いているホロメンのHP+20。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-104", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-104_C.png", //SRC
		"ふつうのパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 白 轟はじめ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキから、Debutホロメン1枚を公開し、ステージに出す。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-108", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-108_U.png", //SRC
		"じゃあ敵だね", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"スタートデッキ 白 轟はじめ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"相手のセンターホロメンとバックホロメン1人を交代させる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hPR-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD05/hPR-002_U.png", //SRC
		"ReGLOSS", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"スタートデッキ 白 轟はじめ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、#ReGLOSSを持つホロメンを好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-016", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-016_C.png", //SRC
		"春先のどか", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 白 轟はじめ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを3枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-017", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-017_C.png", //SRC
		"マネちゃん", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 白 轟はじめ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに1枚以上なければ使えない。<br><br>自分の手札すべてをデッキに戻してシャッフルする。そして自分のデッキを5枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hY01-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY01-001_C.png", //SRC
		"白エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 白 轟はじめ", //PRODUCT
		"白", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD06-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD06/hSD06-001_OC.png", //SRC
		"風真いろは", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OC", //RARE
		"スタートデッキ 緑 風真いろは", //PRODUCT
		"緑", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>グリーンマイク<br>[ターンに1回]このターンの間、自分の緑センターホロメンのアーツ+20。", //SKILL
		"[ホロパワー:-1]<br>みんな頑張ろー!<br>[ゲームに1回]自分の緑ホロメン全員のHP20回復。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-048", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-048_C.png", //SRC
		"風真いろは", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX", //TAG
		"C", //RARE
		"スタートデッキ 緑 風真いろは", //PRODUCT
		"緑", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>皆殿、風真いろはでござる~<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-050", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-050_U.png", //SRC
		"風真いろは", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX", //TAG
		"U", //RARE
		"スタートデッキ 緑 風真いろは", //PRODUCT
		"緑", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>用心棒<br>[コラボポジション限定]相手のホロメンのアーツは、自分のコラボホロメンしか対象にできない(特殊ダメージは除く)。", //KEYWORD
		"緑◇<br>元気を全力でお届けします!<br>20<br>自分のエールデッキの上から1枚を、自分の〈風真いろは〉以外の#秘密結社holoXを持つホロメンに送る。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD06-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD06/hSD06-002_C.png", //SRC
		"風真いろは", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX", //TAG
		"C", //RARE
		"スタートデッキ 緑 風真いろは", //PRODUCT
		"緑", //COLOR
		"80", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>のっと!ﾆﾝﾆﾝ!!<br>自分のホロメン1人のHP10回復。", //KEYWORD
		"◇<br>いえす!ｼﾞｬｷﾝｼﾞｬｷﾝ!!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD06-003", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD06/hSD06-003_U.png", //SRC
		"風真いろは", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX", //TAG
		"U", //RARE
		"スタートデッキ 緑 風真いろは", //PRODUCT
		"緑", //COLOR
		"80", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"緑<br>一刀両断叩き斬る<br>30+<br>自分のセンターホロメンのHPが減っている時、このアーツ+10。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD06-004", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD06/hSD06-004_C.png", //SRC
		"風真いろは", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX", //TAG
		"C", //RARE
		"スタートデッキ 緑 風真いろは", //PRODUCT
		"緑", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"緑◇<br>照れ屋な用心棒<br>60", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD06-005", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD06/hSD06-005_C.png", //SRC
		"風真いろは", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX", //TAG
		"C", //RARE
		"スタートデッキ 緑 風真いろは", //PRODUCT
		"緑", //COLOR
		"120", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>かざまとおでかけ<br>自分のエールデッキの上から1枚を、自分の#秘密結社holoXを持つホロメンに送る。", //KEYWORD
		"緑<br>かざまといっしょ!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD06-006", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD06/hSD06-006_R.png", //SRC
		"風真いろは", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX", //TAG
		"R", //RARE
		"スタートデッキ 緑 風真いろは", //PRODUCT
		"緑", //COLOR
		"220", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>サムライ少女<br>自分のデッキから、[〈ﾁｬｷ丸〉か〈ぽこべぇ〉]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"緑◇<br>刀の錆になるでござる!<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hSD06-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD06/hSD06-007_RR.png", //SRC
		"風真いろは", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX", //TAG
		"RR", //RARE
		"スタートデッキ 緑 風真いろは", //PRODUCT
		"緑", //COLOR
		"180", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>元気をお届け<br>自分の#秘密結社holoXを持つホロメン1人のHP30回復。", //KEYWORD
		"緑◇◇<br>天才では?<br>70+青+50<br>自分のステージにエールが5枚以上ある時、このアーツ+50。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD06-008", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD06/hSD06-008_U.png", //SRC
		"博衣こより", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #ケモミミ", //TAG
		"U", //RARE
		"スタートデッキ 緑 風真いろは", //PRODUCT
		"白", //COLOR
		"70", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ずのー!<br>自分のセンターホロメンが#秘密結社holoXを持つ時、自分の手札が5枚以下なら、自分のデッキを1枚引く。", //KEYWORD
		"◇<br>どやぁ<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD06-009", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD06/hSD06-009_U.png", //SRC
		"鷹嶺ルイ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #トリ #お酒", //TAG
		"U", //RARE
		"スタートデッキ 緑 風真いろは", //PRODUCT
		"赤", //COLOR
		"80", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>頼れる女幹部<br>20<br>自分のアーカイブの#秘密結社holoXを持つDebutホロメン1枚を手札に戻せる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD06-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD06/hSD06-010_U.png", //SRC
		"ラプラス・ダークネス", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #シューター", //TAG
		"U", //RARE
		"スタートデッキ 緑 風真いろは", //PRODUCT
		"紫", //COLOR
		"60", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>狂気の宴<br>30+<br>[コラボポジション限定]このターンの自分のメインステップに自分のSP推しスキルを使っていた時、このアーツ+50。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD06-011", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD06/hSD06-011_C.png", //SRC
		"ﾁｬｷ丸", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 緑 風真いろは", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このツールが付いているホロメンのアーツ+10。<br><br>◆1st以上の〈風真いろは〉に付いていたら能力追加<br>[ターンに1回]相手のターンで、このツールが付いているホロメンがダメージを受けた時、相手のセンターホロメンに特殊ダメージ20を与える。ただし、ダウンしても相手のライフは減らない。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD06-012", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD06/hSD06-012_C.png", //SRC
		"ぽこべぇ", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 緑 風真いろは", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのHP+10。<br><br>◆〈風真いろは〉に付いていたら能力追加<br>このマスコットが付いているホロメンのHP+20。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-104", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-104_C.png", //SRC
		"ふつうのパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 緑 風真いろは", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキから、Debutホロメン1枚を公開し、ステージに出す。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-076", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-076_C.png", //SRC
		"カスタムパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 緑 風真いろは", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分の手札のDebutホロメン1枚を公開し、デッキの下に戻す。自分のデッキから、戻したホロメンと同じカード名のBuzz以外の1stホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-080", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-080_U.png", //SRC
		"秘密結社holoX", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"スタートデッキ 緑 風真いろは", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、#秘密結社holoxを持つホロメンを好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-016", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-016_C.png", //SRC
		"春先のどか", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 緑 風真いろは", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを3枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-017", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-017_C.png", //SRC
		"マネちゃん", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 緑 風真いろは", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに1枚以上なければ使えない。<br><br>自分の手札すべてをデッキに戻してシャッフルする。そして自分のデッキを5枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hY02-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY02-001_C.png", //SRC
		"緑エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 緑 風真いろは", //PRODUCT
		"緑", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD07-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD07/hSD07-001_OC.png", //SRC
		"不知火フレア", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OC", //RARE
		"スタートデッキ 黄 不知火フレア", //PRODUCT
		"黄", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>イエローマイク<br>[ターンに1回]このターンの間、自分の黄センターホロメンのアーツ+20。", //SKILL
		"[ホロパワー:-1]<br>後は引き受けた!<br>[ゲームに1回]自分のセンターホロメンとお休みしていないバックホロメン1人を交代させる。さらに、バックポジションに移動したホロメンのHP30回復。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD07-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD07/hSD07-002_C.png", //SRC
		"不知火フレア", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ハーフエルフ", //TAG
		"C", //RARE
		"スタートデッキ 黄 不知火フレア", //PRODUCT
		"黄", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>こんぬいー!<br>20", //ART1
		"◇◇◇<br>不知火フレアだよ!<br>60", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hSD07-003", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD07/hSD07-003_C.png", //SRC
		"不知火フレア", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ハーフエルフ", //TAG
		"C", //RARE
		"スタートデッキ 黄 不知火フレア", //PRODUCT
		"黄", //COLOR
		"50", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>大切な仲間たちと<br>自分のステージのホロメンが5人以下の時、自分のデッキから、Debutホロメンの[〈尾丸ポルカ〉か〈さくらみこ〉か〈星街すいせい〉か〈白銀ノエル〉]1枚を公開できる:公開したホロメンをステージに出す。そしてデッキをシャッフルする。", //KEYWORD
		"黄<br>キミといっしょにお出かけ<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD07-004", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD07/hSD07-004_U.png", //SRC
		"不知火フレア", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ハーフエルフ", //TAG
		"U", //RARE
		"スタートデッキ 黄 不知火フレア", //PRODUCT
		"黄", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"黄<br>ワンダフルライフ<br>30+<br>自分の手札の枚数が相手より少ない時、このアーツ+10。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD07-005", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD07/hSD07-005_C.png", //SRC
		"不知火フレア", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ハーフエルフ", //TAG
		"C", //RARE
		"スタートデッキ 黄 不知火フレア", //PRODUCT
		"黄", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"黄<br>私からキミへ<br>30", //ART1
		"黄◇<br>キミとティータイム<br>50", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD07-006", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD07/hSD07-006_C.png", //SRC
		"不知火フレア", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ハーフエルフ", //TAG
		"C", //RARE
		"スタートデッキ 黄 不知火フレア", //PRODUCT
		"黄", //COLOR
		"120", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>エルフレンドのさえずり<br>自分のデッキから、〈エルフレンド〉1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>キミを1番好きなのはわたしぃ~♡<br>30+<br>自分のライフが3以下の時、このアーツ+30。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD07-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD07/hSD07-007_U.png", //SRC
		"不知火フレア", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ハーフエルフ", //TAG
		"U", //RARE
		"スタートデッキ 黄 不知火フレア", //PRODUCT
		"黄", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>また一つ成長した私を<br>[バックポジション限定]自分の残りHP70以下のコラボホロメンとこのホロメンを交代できる。", //KEYWORD
		"黄◇<br>キミに見てほしいな!<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD07-008", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD07/hSD07-008_R.png", //SRC
		"不知火フレア", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ハーフエルフ", //TAG
		"R", //RARE
		"スタートデッキ 黄 不知火フレア", //PRODUCT
		"黄", //COLOR
		"250", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"黄◇<br>エルフレパーティー<br>50<br>自分のアーカイブの〈エルフレンド〉1枚をこのホロメンに付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hSD07-009", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD07/hSD07-009_RR.png", //SRC
		"不知火フレア", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ハーフエルフ", //TAG
		"RR", //RARE
		"スタートデッキ 黄 不知火フレア", //PRODUCT
		"黄", //COLOR
		"180", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>疲れ知らず<br>[センターポジション限定]このホロメンが受けるダメージ-10。", //KEYWORD
		"黄◇◇<br>情熱ステージ<br>70+赤+50<br>自分のライフが3以下の時、このアーツ+70。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD07-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD07/hSD07-010_U.png", //SRC
		"白銀ノエル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #お酒", //TAG
		"U", //RARE
		"スタートデッキ 黄 不知火フレア", //PRODUCT
		"白", //COLOR
		"70", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>大物の確証<br>このターンの間、自分のセンターホロメンのアーツ+10。", //KEYWORD
		"◇<br>いっぱい建築したいです<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD07-011", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD07/hSD07-011_U.png", //SRC
		"さくらみこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #ベイビー", //TAG
		"", //RARE
		"スタートデッキ 黄 不知火フレア", //PRODUCT
		"赤", //COLOR
		"60", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>バーニン♪ バーニン♪<br>相手のセンターホロメンに特殊ダメージ10を与える。", //KEYWORD
		"◇<br>魔王軍は無くなりました<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD07-012", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD07/hSD07-012_U.png", //SRC
		"尾丸ポルカ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ケモミミ", //TAG
		"U", //RARE
		"スタートデッキ 黄 不知火フレア", //PRODUCT
		"赤", //COLOR
		"50", //HP
		"Debut", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>僕らに水を<br>自分のセンターホロメンが〈不知火フレア〉の時、自分の手札の枚数が相手より少なければ、自分のデッキを1枚引く。", //KEYWORD
		"◇<br>骨を埋める覚悟<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD07-013", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD07/hSD07-013_U.png", //SRC
		"星街すいせい", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"U", //RARE
		"スタートデッキ 黄 不知火フレア", //PRODUCT
		"青", //COLOR
		"70", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ご飯が底をつきそう……<br>自分のセンターホロメンが〈不知火フレア〉の時、自分のアーカイブのエール1枚を、このホロメン以外の自分のホロメンに送れる。", //KEYWORD
		"◇<br>雇ってください‼<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD07-014", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD07/hSD07-014_U.png", //SRC
		"不知火建設", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"スタートデッキ 黄 不知火フレア", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、〈不知火フレア〉と〈尾丸ポルカ〉と〈さくらみこ〉と〈星街すいせい〉と〈白銀ノエル〉を好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD07-015", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD07/hSD07-015_C.png", //SRC
		"エルフレンド", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 黄 不知火フレア", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このファンが付いているホロメンのHP+10。<br><br>このファンは、自分の〈不知火フレア〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-104", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-104_C.png", //SRC
		"ふつうのパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 黄 不知火フレア", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキから、Debutホロメン1枚を公開し、ステージに出す。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD01-016", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-016_C.png", //SRC
		"春先のどか", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 黄 不知火フレア", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを3枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-017", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-017_C.png", //SRC
		"マネちゃん", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 黄 不知火フレア", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに1枚以上なければ使えない。<br><br>自分の手札すべてをデッキに戻してシャッフルする。そして自分のデッキを5枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-018", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-018_C.png", //SRC
		"サブパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 黄 不知火フレア", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキの上から5枚を見る。その中から、LIMITEDのサポートカード1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hY06-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD07/hY06-001_C.png", //SRC
		"黄エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 黄 不知火フレア", //PRODUCT
		"黄", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-001_OSR.png", //SRC
		"姫森ルーナ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"白", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>パソコンならわかるのら<br>[ターンに1回]自分のデッキから、カード名に「パソコン」を含むアイテム1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SKILL
		"[ホロパワー:-2]<br>ルーナイト集合<br>[ゲームに1回]自分のセンターホロメンが〈姫森ルーナ〉の時に使える:自分のデッキから、〈ルーナイト〉1~4枚を公開し、自分のホロメンに割り振って付ける。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-002_OSR.png", //SRC
		"獅白ぼたん", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"緑", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>poi<br>[ターンに1回]自分のアーカイブのエール1枚を、自分のバックホロメンの〈獅白ぼたん〉に送る。", //SKILL
		"[ホロパワー:-2]<br>狙撃<br>[ゲームに1回]自分のセンターホロメンの色が緑の時に使える:相手のDebut以外のセンターホロメンに特殊ダメージ100を与える。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-003", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-003_OSR.png", //SRC
		"さくらみこ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"赤", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>35P帰ってくるのかッ!?って!<br>[ターンに1回]サイコロを1回振れる:1か2か4か6の時、自分のアーカイブの〈35P〉1枚を手札に戻す。3か5の時、自分のアーカイブの〈35P〉2枚を手札に戻す。", //SKILL
		"[ホロパワー:-2]<br>あきらめない心にぇ<br>[ゲームに1回]自分のセンターホロメンの色が赤の時に使える:自分の手札を好きな枚数選んで好きな順でデッキの下に戻す。そして手札が5枚になるまで、自分のデッキを引く。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-004", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-004_OSR.png", //SRC
		"FUWAMOCO", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"青", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-3]<br>モコちゃん!<br>[ターンに1回]自分のエールデッキの上から1枚を、自分の1stホロメンの〈モココ・アビスガード〉に送る。", //SKILL
		"[ホロパワー:-2]<br>BAU BAU!<br>[ゲームに1回]自分の#Adventを持つホロメン1人を選ぶ。このターンの間、選んだホロメンのアーツは、相手のバックホロメンも対象にできる。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-005", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-005_OSR.png", //SRC
		"常闇トワ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"紫", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>デビルズヴォイス<br>[ターンに1回]このターンの間、自分の#歌を持つ[センターホロメンとコラボホロメン]のアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>悪魔的所業<br>[ゲームに1回]相手のターンで、自分の〈常闇トワ〉がダウンした時に使える:相手のセンターホロメンとコラボホロメンのエール2枚ずつを好きな順でエールデッキの下に戻す。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-006", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-006_OSR.png", //SRC
		"戌神ころね", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"黄", //COLOR
		"6", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>無限の体力<br>[ターンに1回]自分のお休みしている〈戌神ころね〉1人をアクティブにする。", //SKILL
		"[ホロパワー:-3]<br>ウォウウォウウォウウォウ<br>[ゲームに1回]自分の黄ホロメンがダウンした時に使える:そのホロメンのエール1枚を自分の他のホロメンに付け替え、そのダウンしたホロメンを含め重なっているホロメンの中から1枚を手札に戻す。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-007_OSR.png", //SRC
		"角巻わため", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"黄", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>Member sheep いらっしゃい!<br>[ターンに1回]自分のデッキから、ファン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SKILL
		"[ホロパワー:-2]<br>わためは悪くないよねぇ?<br>[ゲームに1回]自分のエールデッキの上から2枚を、自分の〈角巻わため〉1人に送る。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-008", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-008_OSR.png", //SRC
		"アユンダ・リス", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"黄", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>ホロライブID一家<br>[ターンに1回]自分の#ID1期生を持つホロメンがダウンした時に使える:自分のデッキを1枚引く。", //SKILL
		"[ホロパワー:-2]<br>がんばり~リス!<br>[ゲームに1回]このターンの間、自分のステージの〈アユンダ・リス〉全員のアーツ+50。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-009", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-009_C.png", //SRC
		"姫森ルーナ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #ベイビー", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"白", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>みんな~、おりゅ~?<br>10<br>自分の〈ルーナイト〉が付いているホロメンがいない時、自分のデッキから、〈ルーナイト〉1枚を公開し、自分のホロメンに付ける。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP03-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-010_U.png", //SRC
		"姫森ルーナ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #ベイビー", //TAG
		"U", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"白", //COLOR
		"80", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>お菓子の国のお姫様<br>自分のセンターホロメンが〈姫森ルーナ〉の時、自分のデッキを1枚引く。", //KEYWORD
		"白<br>お菓子たべるのら?<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-011", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-011_C.png", //SRC
		"姫森ルーナ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #ベイビー", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"白", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"白<br>おつルーナ<br>40", //ART1
		"白◇<br>ぐっどないと~<br>60", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-012", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-012_U.png", //SRC
		"姫森ルーナ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #ベイビー", //TAG
		"U", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"白", //COLOR
		"120", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>一緒に最高のライブにしようね<br>このターンの間、自分のファンが付いているホロメン1人のアーツ+20。", //KEYWORD
		"白◇<br>約束なのら!<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-013", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-013_R.png", //SRC
		"姫森ルーナ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #ベイビー", //TAG
		"R", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"白", //COLOR
		"110", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>んなたんと一緒に、宇宙に行くのら~!<br>[コラボポジション限定]自分のファンが付いているセンターホロメンの〈姫森ルーナ〉のアーツ+20。", //KEYWORD
		"白<br>ムーンギャラクシー<br>20<br>自分のアーカイブの〈ルーナイト〉1枚を自分の〈姫森ルーナ〉に付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-014", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-014_RR.png", //SRC
		"姫森ルーナ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #ベイビー", //TAG
		"RR", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"白", //COLOR
		"180", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ルーナについてくるのら~<br>自分の推しホロメンが〈姫森ルーナ〉の時、自分のアーカイブの〈ルーナイト〉1枚を自分の〈姫森ルーナ〉に付けられる。", //KEYWORD
		"白白◇<br>お疲れ様なのらね<br>100+紫+50<br>このホロメンに〈ルーナイト〉が付いている時、このアーツ+50。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-015", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-015_RR.png", //SRC
		"轟はじめ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #ベイビー", //TAG
		"RR", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"白", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>メランコリャック<br>[センターポジション限定]自分の#ReGLOSSを持つコラボホロメンが受けるダメージ-20。", //KEYWORD
		"白◇◇<br>これが番長の実力ってやつよ<br>110+赤+50<br>自分の#ReGLOSSを持つバックホロメンが4人以上いる時、このホロメンのアーツ+40。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-016", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-016_C.png", //SRC
		"獅白ぼたん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ケモミミ #シューター", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"緑", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>ららーいおん♪<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP03-017", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-017_U.png", //SRC
		"獅白ぼたん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ケモミミ #シューター", //TAG
		"U", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"緑", //COLOR
		"80", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>プリペア<br>自分の推しホロメンが〈獅白ぼたん〉の時、自分のエールデッキの上から1枚をアーカイブできる:自分のホロメン1人のHP10回復。", //KEYWORD
		"緑<br>ぼ。<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-018", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-018_C.png", //SRC
		"獅白ぼたん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ケモミミ #シューター", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"緑", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"緑<br>ぼたんがアイドルになったら…<br>40", //ART1
		"緑◇<br>絶対、ドキドキさせるから<br>60", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-019", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-019_U.png", //SRC
		"獅白ぼたん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ケモミミ #シューター", //TAG
		"U", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"緑", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>歌う事は楽しい事<br>自分のバックホロメンのエール1枚をアーカイブできる:相手のセンターホロメンかコラボホロメンに特殊ダメージ30を与える。自分のブルームエフェクト「歌う事は楽しい事」はターンに1回しか使えない。", //KEYWORD
		"◇<br>じゅるり<br>30<br>自分の手札の〈角巻わため〉1枚を公開し、デッキの下に戻せる:このホロメンのHP20回復。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-020", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-020_R.png", //SRC
		"獅白ぼたん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ケモミミ #シューター", //TAG
		"R", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"緑", //COLOR
		"110", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>SSSSR<br>自分のエールデッキの上から1枚を、自分のバックホロメンの〈獅白ぼたん〉に送る。", //KEYWORD
		"緑◇<br>ショッピングカートで来た<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-021", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-021_RR.png", //SRC
		"獅白ぼたん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ケモミミ #シューター", //TAG
		"RR", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"緑", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>なんとかしてくれる獅白ぼたん<br>自分のアーカイブの緑エール1枚ずつを、自分の#シューターを持つバックホロメン1~2人に送れる。", //KEYWORD
		"緑◇◇<br>神エイム<br>110青+50<br>自分の推しホロメンが〈獅白ぼたん〉の時、自分のバックホロメンのエール1枚をアーカイブできる:相手のセンターホロメンかコラボホロメンに特殊ダメージ40を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-022", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-022_R.png", //SRC
		"アキ・ローゼンタール", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #ハーフエルフ #お酒", //TAG
		"R", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"緑", //COLOR
		"250", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>異国の世界の姿<br>[センターポジション・コラボポジション限定]相手のパフォーマンスステップが開始する時に使える:このターンの間、自分のライフは相手の能力で減らない。", //KEYWORD
		"緑緑<br>情熱のベリーダンサー<br>50<br>自分の推しホロメンが〈アキ・ローゼンタール〉の時、自分のツールが付いているホロメン全員のHP10回復。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP03-023", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-023_R.png", //SRC
		"兎田ぺこら", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ケモミミ", //TAG
		"R", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"緑", //COLOR
		"230", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>あんたたちぃ<br>サイコロを1回振れる:偶数の時、自分のデッキから、ファン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"緑◇◇<br>カードするぺこ<br>80+<br>このターンに自分の〈兎田ぺこら〉の能力でサイコロを1回以上振っていた時、このアーツ+40。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP03-024", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-024_RR.png", //SRC
		"風真いろは", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX", //TAG
		"RR", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"緑", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>風真が護る<br>自分のアーカイブのエール1枚ずつを、自分の[〈風真いろは〉と〈星街すいせい〉]1人ずつに送れる。", //KEYWORD
		"緑◇◇◇<br>風真が斬る<br>100+白+50<br>このホロメンに緑以外のエールが2枚以上付いている時、このアーツ+50。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-025", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-025_C.png", //SRC
		"さくらみこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #ベイビー", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"赤", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>にゃっはろ~<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP03-026", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-026_U.png", //SRC
		"さくらみこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #ベイビー", //TAG
		"U", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"赤", //COLOR
		"80", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>君と待ち合わせ<br>サイコロを1回振れる:2か4か6の時、相手のセンターホロメンに特殊ダメージ10を与える。3か5の時、自分のデッキを1枚引き、相手のセンターホロメンに特殊ダメージ10を与える。", //KEYWORD
		"赤◇<br>さくらの季節<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-027", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-027_C.png", //SRC
		"さくらみこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #ベイビー", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"赤", //COLOR
		"150", //HP
		"1st", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>エリートな水着<br>40", //ART1
		"赤◇<br>ぷにち<br>60", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-028", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-028_U.png", //SRC
		"さくらみこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #ベイビー", //TAG
		"U", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"赤", //COLOR
		"130", //HP
		"1st", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>応援頼んだぞ<br>30", //ART1
		"赤◇<br>みこぴー!(｀・ω・´)🌸<br>50<br>サイコロを1回振れる:2か4か6の時、相手のセンターホロメンに特殊ダメージ20を与える。3か5の時、相手のセンターホロメンとコラボホロメンに特殊ダメージ20を与える。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-029", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-029_R.png", //SRC
		"さくらみこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #ベイビー", //TAG
		"R", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"赤", //COLOR
		"130", //HP
		"1st", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>にぇ<br>自分のデッキから、〈35P〉1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"赤◇<br>35Pと記念写真<br>30+<br>このホロメンに〈35P〉が付いている時、このアーツ+30。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-030", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-030_RR.png", //SRC
		"さくらみこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #ベイビー", //TAG
		"RR", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"赤", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>エリートギャンブル<br>[センターポジション限定][ターンに1回]自分のメインステップで、このホロメンに〈35P〉が付いている時、サイコロを1回振れる:3か5の時、このターンの間、このホロメンのアーツ+50。", //KEYWORD
		"赤◇◇<br>エリート巫女<br>120+緑+50<br>このホロメンに付いている〈35P〉1枚につき、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-031", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-031_C.png", //SRC
		"赤井はあと", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #料理", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"赤", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>おはるーじゅ!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP03-032", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-032_C.png", //SRC
		"赤井はあと", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #料理", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"赤", //COLOR
		"170", //HP
		"1st", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"赤◇<br>おつるーじゅ!<br>60", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-033", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-033_U.png", //SRC
		"赤井はあと", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #料理", //TAG
		"U", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"赤", //COLOR
		"120", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>全力でいくぞおおお!<br>相手のセンターホロメンに特殊ダメージ10を与える。その相手のセンターホロメンにツールが付いている時、かわりに、相手のセンターホロメンに特殊ダメージ30を与える。", //KEYWORD
		"◇<br>はあちゃまっちゃま~!<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-034", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-034_RR.png", //SRC
		"赤井はあと", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #料理", //TAG
		"RR", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"赤", //COLOR
		"240", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>もう1人のはあと<br>自分のアーカイブの#1期生を持つBuzz以外の[1stホロメンか2ndホロメン]1枚を手札に戻せる。", //KEYWORD
		"赤◇<br>レッド オア ルージュ<br>40+<br>サイコロを1回振れる:奇数の時、相手のセンターホロメンとコラボホロメンに特殊ダメージ20を与える。偶数の時、このアーツ+40。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP03-035", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-035_R.png", //SRC
		"鷹嶺ルイ", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #トリ #お酒", //TAG
		"R", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"赤", //COLOR
		"240", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"赤◇<br>challenger<br>50<br>自分の推しホロメンが〈鷹嶺ルイ〉の時、自分の手札2枚をアーカイブできる:自分のデッキを3枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP03-036", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-036_R.png", //SRC
		"小鳥遊キアラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #トリ", //TAG
		"R", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"赤", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ハッピータイム<br>自分のデッキから、〈小鳥遊キアラ〉1~4枚を公開し、アーカイブできる。そしてデッキをシャッフルする。", //KEYWORD
		"赤◇<br>鋼の翼<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-037", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-037_C.png", //SRC
		"モココ・アビスガード", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ケモミミ", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"赤", //COLOR
		"80", //HP
		"Debut", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>フワワじゃないよ、モココだよ<br>20<br>このアーツは、自分のセンターホロメンが〈フワワ・アビスガード〉の時、エール1枚を必要とせずに使える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP03-038", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-038_C.png", //SRC
		"モココ・アビスガード", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ケモミミ", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"赤", //COLOR
		"130", //HP
		"1st", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>遊びの時間だー!<br>DebutからBloomした時、自分のデッキから、1stホロメンの〈フワワ・アビスガード〉1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>モココとドーナツクッキング<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-039", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-039_R.png", //SRC
		"モココ・アビスガード", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ケモミミ", //TAG
		"R", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"赤", //COLOR
		"240", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>魔界乃番犬の暴れん坊<br>自分のリセットステップで、自分のセンターホロメンが〈フワワ・アビスガード〉の時、このホロメンはバックポジションに移動してもお休みしない。", //KEYWORD
		"赤青<br>もこもこしてる方<br>50+<br>[コラボポジション限定]自分のセンターホロメンが〈フワワ・アビスガード〉の時、このアーツ+30。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP03-040", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-040_C.png", //SRC
		"フワワ・アビスガード", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ケモミミ", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"青", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>チワワじゃないよ、フワワだよ<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP03-041", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-041_C.png", //SRC
		"フワワ・アビスガード", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ケモミミ", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"青", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>魔界乃番犬のまとめ役<br>40", //ART1
		"青◇<br>ふわふわしてる方<br>60", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-042", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-042_U.png", //SRC
		"フワワ・アビスガード", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ケモミミ", //TAG
		"U", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"青", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>フワ花流水<br>自分のステージに〈モココ・アビスガード〉がいる時、相手のセンターホロメンかバックホロメン1人に特殊ダメージ20を与える。ただし、ダウンしても相手のライフは減らない。", //KEYWORD
		"◇◇<br>フワワと森のお散歩<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-043", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-043_RR.png", //SRC
		"フワワ・アビスガード", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ケモミミ", //TAG
		"RR", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"青", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"青<br>ドーナツ大好き<br>60紫+50", //ART1
		"青赤◇<br>一緒に食べる?<br>100紫+50<br>[センターポジション限定]自分の推しホロメンが〈FUWAMOCO〉の時、このホロメンのエール1枚を、自分の〈モココ・アビスガード〉に付け替えられる:相手のセンターホロメンに特殊ダメージ50を与える。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-044", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-044_R.png", //SRC
		"星街すいせい", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"R", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"青", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>プラネットステージ<br>自分のデッキの上から4枚を見る。その中から、〈星街すいせい〉1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //KEYWORD
		"青◇<br>バーチャルゴースト<br>40<br>自分の推しホロメンが〈星街すいせい〉の時、このホロメンの青エール1枚を、自分のバックホロメンの〈星街すいせい〉に付け替えられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-045", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-045_R.png", //SRC
		"こぼ・かなえる", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"R", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"青", //COLOR
		"230", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ブルーレイン<br>自分の#IDを持つホロメンのエール1枚をアーカイブできる:相手のバックホロメンに特殊ダメージ30を10ずつ割り振って与える。ただし、ダウンしても相手のライフは減らない。", //KEYWORD
		"青◇<br>元気いっぱい!<br>40+<br>相手のHPが減っているバックホロメン1人につき、このアーツ+10。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP03-046", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-046_C.png", //SRC
		"火威青", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #絵", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"青", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>可愛い女の子かと思った?<br>10", //ART1
		"◇◇<br>じゃじゃーん! 青くんでした。<br>40", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP03-047", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-047_C.png", //SRC
		"火威青", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #絵", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"青", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"青◇<br>アフタヌーンティーデートのその後に…<br>60", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-048", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-048_U.png", //SRC
		"火威青", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #絵", //TAG
		"U", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"青", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>僕、カッコいいでしょ?<br>30", //ART1
		"◇◇<br>ReGLOSSのボーイッシュ担当<br>40<br>このホロメンのエール1枚を、自分の#ReGLOSSを持つバックホロメンに付け替えられる。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-049", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-049_R.png", //SRC
		"火威青", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #絵", //TAG
		"R", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"青", //COLOR
		"230", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>困ったお姫様たちだね<br>自分のエールデッキから、自分の#ReGLOSSを持つセンターホロメンと同色のエール1枚を公開し、自分の#ReGLOSSを持つホロメンに送る。そしてエールデッキをシャッフルする。", //KEYWORD
		"青◇◇<br>イケメンにお任せを<br>50<br>相手のセンターホロメンかバックホロメン1人どちらかに、自分の異なるカード名の#ReGLOSSを持つバックホロメン1人につき、特殊ダメージ10を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP03-050", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-050_R.png", //SRC
		"FUWAMOCO", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ケモミミ", //TAG
		"R", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"青赤", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇◇<br>魔界乃番犬シスターズ<br>40<br>自分のエールデッキから、[赤エールか青エール]1枚を公開し、自分の#Adventを持つホロメンに送る。そしてエールデッキをシャッフルする。", //ART1
		"青赤<br>2人揃ってFUWAMOCOです!<br>60", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンは〈フワワ・アビスガード〉〈モココ・アビスガード〉としても扱う", //EXTRA
		"" //BAN
		],
	[
		"hBP03-051", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-051_C.png", //SRC
		"常闇トワ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #歌 #シューター", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"紫", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>こんやっぴー<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP03-052", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-052_U.png", //SRC
		"常闇トワ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #歌 #シューター", //TAG
		"U", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"紫", //COLOR
		"80", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"紫<br>そういう感じなんだ<br>20<br>相手のセンターホロメンに特殊ダメージ10を与える。その後、自分の推しホロメンが〈常闇トワ〉の時、相手の[センターホロメンかコラボホロメン]に付いているツール1枚をアーカイブできる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-053", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-053_C.png", //SRC
		"常闇トワ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #歌 #シューター", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"紫", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>おつやっぴー<br>30", //ART1
		"紫◇<br>きゅりん<br>60", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-054", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-054_U.png", //SRC
		"常闇トワ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #歌 #シューター", //TAG
		"U", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"紫", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>トワにしか出せない色<br>相手のセンターホロメンかコラボホロメンに特殊ダメージ20を与える。", //KEYWORD
		"◇<br>大爆発させちゃうぜ!<br>30<br>このホロメンの紫エール4枚をアーカイブできる:相手のステージのエール1枚をエールデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-055", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-055_R.png", //SRC
		"常闇トワ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #歌 #シューター", //TAG
		"R", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"紫", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"紫<br>トワとお家デートしたっていい<br>40", //ART1
		"紫◇<br>てんQ<br>50<br>自分の#歌を持つバックホロメンがいる時、相手のコラボホロメンに特殊ダメージ20を与える。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-056", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-056_RR.png", //SRC
		"常闇トワ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #歌 #シューター", //TAG
		"RR", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"紫", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"紫<br>私を縛る固定概念を壊せ<br>30黄+50<br>相手のセンターホロメンかコラボホロメンに特殊ダメージ30を与える。", //ART1
		"紫紫◇<br>Break your ×××<br>80黄+50<br>相手のセンターホロメンかコラボホロメンどちらかに、自分の#歌を持つバックホロメン1人につき、特殊ダメージ20を与える。ただし、数える人数は4人まで。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-057", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-057_C.png", //SRC
		"ロボ子さん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #シューター", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"紫", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>はろーぼー!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP03-058", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-058_C.png", //SRC
		"ロボ子さん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #シューター", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"紫", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>おつろぼー<br>30", //ART1
		"紫◇<br>いちゃあま彼女<br>60", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-059", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-059_U.png", //SRC
		"ロボ子さん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #シューター", //TAG
		"U", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"紫", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>PONしたらその分<br>自分のデッキの上から3枚を見る。その中から、#0期生を持つホロメン1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //KEYWORD
		"◇<br>笑顔になーーれっ<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-060", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-060_R.png", //SRC
		"ロボ子さん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #シューター", //TAG
		"R", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"紫", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>自称【高性能】<br>70+緑+50<br>相手のステージにエールが7枚以上ある時、このアーツ+70。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-061", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-061_C.png", //SRC
		"戌神ころね", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"黄", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>ぉぁよ~<br>20", //ART1
		"◇◇◇<br>ゆびゆび~<br>60", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP03-062", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-062_U.png", //SRC
		"戌神ころね", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ", //TAG
		"U", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"黄", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ころねダイナー<br>このホロメンのエール1枚をアーカイブできる:自分のデッキから、#ゲーマーズを持つDebutホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"黄<br>ご注文はこれだでな<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-063", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-063_C.png", //SRC
		"戌神ころね", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"黄", //COLOR
		"200", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"黄<br>おつころ~ん<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-064", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-064_U.png", //SRC
		"戌神ころね", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ", //TAG
		"U", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"黄", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"黄◇<br>ぶるぁあああああ!!!!!!!!!!!!!!<br>40+<br>自分の初期ライフから減っているライフ1につき、このアーツ+10。", //ART1
		"◇◇◇<br>おーしぇーい<br>70", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-065", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-065_R.png", //SRC
		"戌神ころね", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ", //TAG
		"R", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"黄", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>ボクシングスタイル<br>[コラボポジション限定]相手のメインステップの間、自分のセンターホロメンの〈戌神ころね〉のHPは相手の能力で減らず、変動しない。", //KEYWORD
		"◇◇<br>ほらよ~<br>30<br>自分のエールデッキの上から1枚を、自分の#ゲーマーズを持つホロメンに送る。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-066", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-066_RR.png", //SRC
		"戌神ころね", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ", //TAG
		"RR", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"黄", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>わんだふぉ~♡<br>このホロメンがダウンした時、自分のエールデッキの上から1枚を自分の〈戌神ころね〉に送る。", //KEYWORD
		"黄黄◇<br>最凶天災<br>120+白+50<br>このアーツの対象が相手の2ndホロメンの時、このホロメンに重なっている1stホロメン1枚をアーカイブできる:このアーツ+50。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-067", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-067_C.png", //SRC
		"角巻わため", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #ケモミミ #歌", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"黄", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>こんばんドドド~!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP03-068", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-068_U.png", //SRC
		"角巻わため", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #ケモミミ #歌", //TAG
		"U", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"黄", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"黄<br>わためのうた<br>20<br>自分の〈わためいと〉が付いているホロメンがいる時、自分のアーカイブのエール1枚を自分の黄ホロメンに送れる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-069", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-069_C.png", //SRC
		"角巻わため", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #ケモミミ #歌", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"黄", //COLOR
		"190", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"黄<br>癒しのひととき<br>30", //ART1
		"◇◇◇<br>応援してくれるよねぇ?<br>90", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-070", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-070_U.png", //SRC
		"角巻わため", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #ケモミミ #歌", //TAG
		"U", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"黄", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>めいっぱい歌って踊ります!<br>自分のステージのホロメンが5人以下の時、自分のデッキから、Debutホロメンの〈角巻わため〉1枚を公開し、ステージに出せる。そしてデッキをシャッフルする。", //KEYWORD
		"◇◇<br>最後まで見ててね、わためいと!<br>30<br>自分のエールデッキの上から1枚を、自分のバックホロメンの〈角巻わため〉に送る。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-071", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-071_R.png", //SRC
		"角巻わため", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #ケモミミ #歌", //TAG
		"R", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"黄", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>Member sheep おかえり~<br>自分のアーカイブの〈わためいと〉1枚を手札に戻せる。", //KEYWORD
		"黄◇<br>つのまきじゃんけん<br>50<br>相手と勝敗が決まるまでじゃんけんできる:自分が勝った時、このターンの間、このホロメンは赤特攻+30を得る。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-072", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-072_RR.png", //SRC
		"角巻わため", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #ケモミミ #歌", //TAG
		"RR", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"黄", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>まだまだいくよー!<br>このホロメンがダウンした時、このホロメンのエール1枚を、自分の他の〈角巻わため〉に付け替えられる。", //KEYWORD
		"黄◇◇<br>わためぇ Night Fever!!<br>80+青+50<br>[センターポジション限定]このホロメンにエールが6枚以上付いている時、このターンの間、このホロメンと自分のコラボホロメンのアーツ+100。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-073", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-073_C.png", //SRC
		"アユンダ・リス", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #ケモミミ #歌", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"黄", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>こんリス<br>20", //ART1
		"◇◇◇<br>ぷるぷる~<br>60<br>このホロメンのエール1枚を、自分の〈戌神ころね〉に付け替えられる。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP03-074", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-074_U.png", //SRC
		"アユンダ・リス", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #ケモミミ #歌", //TAG
		"U", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"黄", //COLOR
		"80", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>繋がる願い<br>20+<br>■自分のステージに〈アイラニ・イオフィフティーン〉がいる時、このアーツ+10。<br>■自分のステージに〈ムーナ･ホシノヴァ〉がいる時、このアーツ+10。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-075", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-075_C.png", //SRC
		"アユンダ・リス", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #ケモミミ #歌", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"黄", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>おつリスー<br>30", //ART1
		"黄◇◇<br>おやすみの思い出<br>70", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-076", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-076_U.png", //SRC
		"アユンダ・リス", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #ケモミミ #歌", //TAG
		"U", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"黄", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>いやっほー! みんな元気?<br>自分のエールデッキから、[緑エールか黄エール]1枚を公開し、自分のホロメンに送る。そしてエールデッキをシャッフルする。", //KEYWORD
		"◇<br>ぷるぷる、おつリス!!!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-077", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-077_R.png", //SRC
		"アユンダ・リス", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #ケモミミ #歌", //TAG
		"R", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"黄", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>同期の絆<br>自分のステージのホロメンが5人以下の時、自分のデッキから、#ID1期生を持つDebutホロメン1枚を公開し、ステージに出せる。そしてデッキをシャッフルする。", //KEYWORD
		"黄◇<br>ナッツ<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-078", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-078_RR.png", //SRC
		"アユンダ・リス", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #ケモミミ #歌", //TAG
		"RR", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"黄", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>マジカルサポート<br>自分の#ID1期生を持つホロメンのエール1枚を、自分の他のホロメンに付け替えられる。", //KEYWORD
		"黄◇◇<br>魔法の森のリスの女の子<br>50+青+50<br>■このホロメンに緑エールが付いている時、このアーツ+50。<br>■このホロメンに青エールが付いている時、このアーツ+50。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-079", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-079_RR.png", //SRC
		"不知火フレア", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ハーフエルフ", //TAG
		"RR", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"黄", //COLOR
		"240", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>今日はステキな日<br>自分のエールデッキから、黄エール1枚を公開し、このホロメンに送る。そしてエールデッキをシャッフルする。", //KEYWORD
		"黄◇<br>サンライズエール<br>50+<br>このホロメンにエールが3枚以上付いている時、このアーツ+30。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP03-080", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-080_C.png", //SRC
		"音乃瀬奏", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #歌", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"黄", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>ドレミファソラシド~!<br>20", //ART1
		"◇◇◇<br>音楽家の卵! 音乃瀬~奏で~~~す!<br>50", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP03-081", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-081_C.png", //SRC
		"音乃瀬奏", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #歌", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"黄", //COLOR
		"180", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>明日は月曜日~っ♪<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-082", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-082_U.png", //SRC
		"音乃瀬奏", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #歌", //TAG
		"U", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"黄", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ここが私のステージだから!<br>自分のステージのエール1~2枚を、このホロメンに付け替えられる。", //KEYWORD
		"黄◇◇<br>ぷにぷにじゃないっ<br>60", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-083", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-083_R.png", //SRC
		"音乃瀬奏", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #歌", //TAG
		"R", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"黄", //COLOR
		"250", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>なんちゅーこった<br>相手のパフォーマンスステップが終了する時、そのパフォーマンスステップに自分のライフが減っていたら、自分のアーカイブのエール1枚をこのホロメンに送れる。", //KEYWORD
		"黄◇◇◇<br>歌姫 音乃瀬奏さん<br>120", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP03-084", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-084_U.png", //SRC
		"ゴージャスパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のホロパワー1枚をアーカイブしなければ使えない。<br><br>自分のデッキから、自分の推しホロメンと同色の1stホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-085", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-085_U.png", //SRC
		"スーパーパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキの上から4枚を見る。その中から、[Debutホロメンと1stホロメン]1枚ずつを公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP03-086", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-086_C.png", //SRC
		"デュアルモニターパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキから、エクストラ「このホロメンはデッキに何枚でも入れられる」を持つDebutホロメン1~2枚を公開し、ステージに出す。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP03-087", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-087_C.png", //SRC
		"コールアンドレスポンス", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のステージのエール1枚を、自分のホロメンに付け替える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-088", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-088_U.png", //SRC
		"凸待ち", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のライフが相手より少ない時にしか使えない。<br><br>相手のコラボホロメンがいない時、相手は、自身のバックホロメン1人をコラボポジションに移動させる(移動はコラボとしては扱わない)。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP03-089", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-089_U.png", //SRC
		"ファンミーティング", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキから、ファン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP03-090", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-090_U.png", //SRC
		"ホロライブ言えるかな?", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキの上から4枚を見る。その中から、Debutホロメンを好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-091", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-091_U.png", //SRC
		"ホロライブインドネシア1期生", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、#ID1期生を持つホロメンを好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP03-092", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-092_U.png", //SRC
		"ホロライブ0期生", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、#0期生を持つホロメンを好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP03-093", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-093_U.png", //SRC
		"ホロライブ4期生", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、#4期生を持つホロメンを好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP03-094", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-094_U.png", //SRC
		"FPS配信", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、#シューターを持つホロメンを好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP03-095", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-095_C.png", //SRC
		"ホロキャップ", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◆DebutホロメンかSpotホロメンに付いていたら能力追加<br>■このツールが付いているホロメンのHP+30。<br>■このツールが付いているホロメンは相手から特殊ダメージを受けない。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-096", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-096_U.png", //SRC
		"ライフル", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このツールが付いているホロメンのアーツ+10。<br><br>◆#シューターを持つ1st以上のホロメンに付いていたら能力追加<br>このツールが付いているホロメンが、相手のホロメン1人に与える特殊ダメージ+10。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-097", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-097_C.png", //SRC
		"リコーダー", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このツールが付いているホロメンのアーツ+10。<br><br>◆1st以上の〈音乃瀬奏〉に付いていたら能力追加<br>このツールが付いているホロメンが相手のホロメンをダウンさせた時、自分のデッキを1枚引く。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-098", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-098_U.png", //SRC
		"金時", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのHP+20。<br><br>◆〈さくらみこ〉に付いていたら能力追加<br>このマスコットが付いているホロメンがコラボした時、自分のデッキを1枚引く。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-099", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-099_C.png", //SRC
		"マグチ", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのアーツ+10。<br><br>◆〈さくらみこ〉に付いていたら能力追加<br>このマスコットが付いているホロメンがコラボした時、このターンの間、自分のセンターホロメンの〈さくらみこ〉のアーツ+10。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-100", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-100_C.png", //SRC
		"ペロ", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのHP+20。<br><br>◆〈フワワ・アビスガード〉か〈モココ・アビスガード〉に付いていたら能力追加<br>このマスコットが付いているホロメンのアーツに必要なエールの色すべてを◇にする。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-101", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-101_C.png", //SRC
		"ビビ", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのHP+20。<br><br>◆〈常闇トワ〉に付いていたら能力追加<br>このマスコットが付いているホロメンが、相手のホロメン1人に与える特殊ダメージ+10。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-102", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-102_U.png", //SRC
		"フトイヌ", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのアーツ+10。<br><br>◆〈戌神ころね〉に付いていたら能力追加<br>このマスコットが付いているホロメンがコラボした時、自分のアーカイブの黄エール1枚をこのホロメンに送れる。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-103", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-103_C.png", //SRC
		"ホソイヌ", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのアーツ+10。<br><br>◆〈戌神ころね〉に付いていたら能力追加<br>このマスコットが付いているホロメンがダウンした時、自分のホロパワー1枚をアーカイブできる:このマスコットを手札に戻す。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-104", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-104_C.png", //SRC
		"Riscot", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのアーツ+10。<br><br>◆〈アユンダ・リス〉に付いていたら能力追加<br>このマスコットが付いているホロメンがコラボした時、自分のステージのエール1枚を、このホロメンに付け替えられる。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-105", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-105_U.png", //SRC
		"ルーナイト", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"相手のターンで、このファンが付いているホロメンがダメージを受ける時、このファンをアーカイブできる:このファンが付いていたホロメンの受けるダメージ-30。<br><br>このファンは、自分の〈姫森ルーナ〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-106", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-106_C.png", //SRC
		"SSRB", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このファンが付いているホロメンの能力でエールをアーカイブする時、アーカイブするエール1枚のかわりに、このファンをアーカイブできる。<br><br>このファンは、自分の〈獅白ぼたん〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-107", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-107_U.png", //SRC
		"35P", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■このファンが付いているホロメンがアーツを使う時、このファンを赤エールとしても扱う。<br>■このファンが付いているホロメンがダウンした時、相手は、自身のデッキを1枚引ける。<br><br>このファンは、自分の〈さくらみこ〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-108", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-108_C.png", //SRC
		"はあとん", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"#白上'sキャラクター", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このファンが付いているホロメンが能力でサイコロを振った時、このファンをアーカイブできる:そのサイコロの結果をすべて無くし、はじめからサイコロを振り直す。<br><br>このファンは、自分の〈赤井はあと〉だけに付けられ、1人につき何枚でも付けられる", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-109", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-109_C.png", //SRC
		"Ruffians", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"相手のターンで、このファンが付いているホロメンがダウンした時、自分のアーカイブの青エール1枚を、自分の〈フワワ・アビスガード〉に送れる。<br><br>このファンは、自分の〈フワワ・アビスガード〉か〈モココ・アビスガード〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-110", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-110_U.png", //SRC
		"ろぼさー", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■このファンが付いているホロメンがアーツを使う時、このファンを紫エールとしても扱う。<br>■このファンが付いているホロメンのアーツ-10。<br><br>このファンは、自分の〈ロボ子さん〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-111", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-111_C.png", //SRC
		"ころねすきー", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このファンが付いているホロメンのバトンタッチに必要な◇-1。<br><br>このファンは、自分の〈戌神ころね〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-112", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-112_U.png", //SRC
		"わためいと", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"相手のターンで、このファンが付いているホロメンがダウンした時、このホロメンの黄エール1~2枚を、自分の他の〈角巻わため〉1人に付け替えられる。<br><br>このファンは、自分の〈角巻わため〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-113", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-113_C.png", //SRC
		"Risuners", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"[ターンに1回]このファンが付いているホロメンにエールが付いた時、このターンの間、このホロメンのアーツ+10。<br><br>このファンは、自分の〈アユンダ・リス〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hY01-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY01-001_C.png", //SRC
		"白エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"白", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hY02-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY02-001_C.png", //SRC
		"緑エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"緑", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hY03-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY03-001_C.png", //SRC
		"赤エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"赤", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hY04-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY04-001_C.png", //SRC
		"青エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"青", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hY05-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY05-001_C.png", //SRC
		"紫エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"紫", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hY06-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD07/hY06-001_C.png", //SRC
		"黄エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「エリートスパーク」", //PRODUCT
		"黄", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-001_OSR.png", //SRC
		"博衣こより", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"白", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>こより実験中<br>[ターンに1回]このターンの間、自分の#こよラボを持つサポートカードが付いている〈博衣こより〉1人のアーツ+30。", //SKILL
		"[ホロパワー:-2]<br>助手くん、んーまっ!<br>[ゲームに1回]相手のターンで、自分の〈こよりの助手くん〉が付いている〈博衣こより〉が相手からダメージを受ける時に使える:そのホロメン1人が受けるダメージ-100。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-002_OSR.png", //SRC
		"儒烏風亭らでん", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"緑", //COLOR
		"6", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>ReGLOSSの風流人<br>[ターンに1回]自分のアーカイブのエール1枚を、自分の#ReGLOSSを持つホロメンに送る。", //SKILL
		"[ホロパワー:-2]<br>余った時間でぐるぐる<br>[ゲームに1回]自分のアーカイブの#きのこを持つイベント1~4枚を手札に戻す。そして手札に戻したカード2枚につき、自分のデッキを1枚引く。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-003", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-003_OSR.png", //SRC
		"一条莉々華", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"赤", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-3]<br>Reach the top!<br>[ターンに1回]自分のセンターホロメンが#ReGLOSSを持つ時、相手のコラボホロメンに特殊ダメージ50を与える。", //SKILL
		"[ホロパワー:-1]<br>かわいい! ポジティブ! ジーニアス!<br>[ゲームに1回]相手のターンで、自分の〈一条莉々華〉がダウンした時に使える:自分のデッキから、[〈一条莉々華〉と〈限界飯〉]1枚ずつを公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-004", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-004_OSR.png", //SRC
		"雪花ラミィ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"青", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-1]<br>愛してる<br>[ターンに1回]相手のターンで、自分のホロメンがダウンした時に使える:そのホロメンに付いているファン1枚を手札に戻す。", //SKILL
		"[ホロパワー:-3]<br>ぶーん、バリバリバリバリ<br>[ゲームに1回]自分の〈雪花ラミィ〉1人を選ぶ。このターンの間、選んだホロメンが、相手のホロメン1人に与える特殊ダメージ+100し、選んだホロメンが相手のホロメンをダウンさせた時、自分のデッキを2枚引く。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-005", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-005_OSR.png", //SRC
		"ラプラス・ダークネス", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"紫", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>総帥のお仕事<br>[ターンに1回]このターンの間、自分のホロメンの能力でサイコロを1度に3回振る時、そのサイコロの目の数すべてを5として扱う。", //SKILL
		"[ホロパワー:-3]<br>我ら秘密結社holoX!<br>[ゲームに1回]自分の#秘密結社holoXを持つホロメン1人を選ぶ。このターンの間、選んだホロメンのアーツは、エールを必要とせずに使える。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-006", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-006_OSR.png", //SRC
		"大空スバル", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"黄", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>メンタル! フィジカル! パッション!<br>[ターンに1回]相手のターンで、自分の〈大空スバル〉が相手からダメージを受ける時に使える:自分の〈大空スバル〉全員が受けるダメージ-30。", //SKILL
		"[ホロパワー:-2]<br>リアクション芸<br>[ゲームに1回]自分のライフが3以下の時に使える:このターンの間、自分のセンターホロメンの〈大空スバル〉のアーツ+100。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-007_OSR.png", //SRC
		"アーニャ・メルフィッサ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"黄", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>神秘の儀式<br>[ターンに1回]自分のデッキから、〈古代武器〉1枚を公開し、自分のホロメンに付ける。そしてデッキをシャッフルする。", //SKILL
		"[ホロパワー:-2]<br>人生のこと考えていた方が勝てる<br>[ゲームに1回]自分のアーカイブのエールを、自分の〈古代武器〉が付いているホロメン全員に1枚ずつ送る。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-008", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-008_C.png", //SRC
		"博衣こより", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #ケモミミ", //TAG
		"C", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"白", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>こんこよ~<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP04-009", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-009_U.png", //SRC
		"博衣こより", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #ケモミミ", //TAG
		"U", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"白", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>終わりなき輪廻に迷いし子らよ<br>20<br>自分のデッキの上から3枚を見る。その中から、[#秘密結社holoXを持つDebutホロメンか#こよラボを持つサポートカード]1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-010_C.png", //SRC
		"博衣こより", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #ケモミミ", //TAG
		"C", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"白", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>助手く~ん、なんかお疲れっぽい?<br>40", //ART1
		"白◇<br>こよに添い寝される?<br>60", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-011", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-011_U.png", //SRC
		"博衣こより", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #ケモミミ", //TAG
		"U", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"白", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>助手くんっ見ててね!<br>30<br>自分のアーカイブの〈こよりの助手くん〉1枚を、自分の他の〈博衣こより〉に付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-012", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-012_R.png", //SRC
		"博衣こより", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #ケモミミ", //TAG
		"R", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"白", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>はい! はい! はい! はい!<br>自分のデッキから、#こよラボを持つサポートカード1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"白<br>助手くんとこよはずっと一緒だよ!<br>30<br>このホロメンに〈こよりの助手くん〉が付いている時、自分のデッキを1枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-013", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-013_RR.png", //SRC
		"博衣こより", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #ケモミミ", //TAG
		"RR", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"白", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>絶対諦めない!<br>このホロメンが相手のホロメンをダウンさせた時、自分のデッキの上から1枚をホロパワーにする。その後、自分のホロパワーを見る。その中から1枚を公開し、手札に加える。そしてホロパワーをシャッフルする。", //KEYWORD
		"白◇◇<br>かくせいのこより<br>160緑+50<br>このホロメンに#こよラボを持つサポートカードが付いている時、自分のデッキから、#こよラボを持つサポートカード1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-014", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-014_R.png", //SRC
		"白上フブキ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #ゲーマーズ #ケモミミ #絵", //TAG
		"R", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"白", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>戻っておいで<br>自分のアーカイブの#白上'sキャラクターを持つカード1~2枚を手札に戻せる。", //KEYWORD
		"白◇◇<br>私の大切な人<br>100+緑+50<br>自分のステージに〈白上フブキ〉以外の#ゲーマーズを持つホロメンがいる時、このアーツ+50。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-015", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-015_R.png", //SRC
		"IRyS", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #歌", //TAG
		"R", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"白", //COLOR
		"230", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"白◇<br>The Race Queen<br>30+<br>自分のステージの#Promiseを持つホロメン1人につき、このアーツ+10。ただし、数える人数は4人まで。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP04-016", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-016_C.png", //SRC
		"ラオーラ・パンテーラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #ケモミミ #絵", //TAG
		"C", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"白", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>チアオーラ<br>10<br>自分のステージのホロメンが5人以下の時、自分のデッキから、#Justiceを持つSpotホロメン1枚を公開し、ステージに出せる。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP04-017", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-017_C.png", //SRC
		"ラオーラ・パンテーラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #ケモミミ #絵", //TAG
		"C", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"白", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>正義のピンクパンサー<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-018", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-018_U.png", //SRC
		"ラオーラ・パンテーラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #ケモミミ #絵", //TAG
		"U", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"白", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>神眼の描き手<br>このターンの間、自分のステージの#絵を持つホロメン1人のアーツ+20。", //KEYWORD
		"◇◇<br>情報収集はお手の物<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-019", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-019_R.png", //SRC
		"ラオーラ・パンテーラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #ケモミミ #絵", //TAG
		"R", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"白", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>只今、情報収集中<br>自分のデッキの上から3枚を見る。その中から、#絵を持つホロメン1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //KEYWORD
		"◇◇◇<br>Art Streamer<br>70+赤+50<br>[コラボポジション限定]自分のセンターホロメンが#絵を持つ時、このアーツ+80。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-020", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-020_C.png", //SRC
		"儒烏風亭らでん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #お酒", //TAG
		"C", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"緑", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>儒烏風亭一門は前座見習い!<br>20", //ART1
		"緑◇<br>儒烏風亭らでんでございます!<br>40", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP04-021", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-021_U.png", //SRC
		"儒烏風亭らでん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #お酒", //TAG
		"U", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"緑", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>あなたに学びと面白いをお届け<br>このターンに自分が#きのこを持つイベントを使っていた時、自分の#ReGLOSSを持つホロメン1人のHP20回復。", //KEYWORD
		"◇<br>らでんスタンバイ<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-022", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-022_C.png", //SRC
		"儒烏風亭らでん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #お酒", //TAG
		"C", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"緑", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"緑<br>博識ツッコミ<br>30", //ART1
		"緑◇<br>まぁそんなとこですな<br>50", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-023", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-023_U.png", //SRC
		"儒烏風亭らでん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #お酒", //TAG
		"U", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"緑", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>ReGLOSSの賑やかし<br>相手のターンで、このホロメンがダウンした時、このホロメンのエール1枚を、自分の他の#ReGLOSSを持つホロメンに付け替えられる。", //KEYWORD
		"◇<br>ネタ枠担当<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-024", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-024_R.png", //SRC
		"儒烏風亭らでん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #お酒", //TAG
		"R", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"緑", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>冷静沈着<br>[センターポジション限定]相手のメインステップの間、このホロメンのHPは相手の能力で減らず、変動しない。", //KEYWORD
		"緑<br>喝采反芻<br>30<br>自分のアーカイブのエール1枚をこのホロメンに送れる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-025", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-025_RR.png", //SRC
		"儒烏風亭らでん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #お酒", //TAG
		"RR", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"緑", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>伝統と革新<br>自分のデッキから、#きのこを持つイベント1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"緑緑◇◇<br>御後がよろしいようで<br>140+白+50<br>自分の推しホロメンが〈儒烏風亭らでん〉の時、このホロメンのエール2枚を、自分のバックホロメン2人に1枚ずつ付け替えられる:このアーツ+30。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-026", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-026_R.png", //SRC
		"大神ミオ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ #料理", //TAG
		"R", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"緑", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>フブキは特別な存在<br>自分の推しホロメンが〈白上フブキ〉の時、自分のエールデッキから、白エール1枚を公開し、自分の〈白上フブキ〉に送る。そしてエールデッキをシャッフルする。", //KEYWORD
		"緑◇◇<br>うちってフブキのものだったの?<br>100+白+50<br>自分のステージに〈大神ミオ〉以外の#ゲーマーズを持つホロメンがいる時、このアーツ+50。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-027", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-027_R.png", //SRC
		"パヴォリア・レイネ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID2期生 #トリ #絵", //TAG
		"R", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"緑", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>HOLORO<br>自分のエールデッキの上から1枚を、自分の〈クレイジー・オリー〉か〈アーニャ・メルフィッサ〉に送る。", //KEYWORD
		"緑<br>Terima Kasih<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-028", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-028_C.png", //SRC
		"セシリア・イマーグリーン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #語学", //TAG
		"C", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"緑", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>正義の調べ<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP04-029", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-029_C.png", //SRC
		"セシリア・イマーグリーン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #語学", //TAG
		"C", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"緑", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇◇<br>『古代自動人形』<br>60", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-030", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-030_U.png", //SRC
		"セシリア・イマーグリーン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #語学", //TAG
		"U", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"緑", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>こんな旋律思いついたの<br>自分のステージのエール1~2枚を選び、自分のホロメンに割り振って付け替えられる。", //KEYWORD
		"緑◇<br>聞いてくれる?<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-031", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-031_R.png", //SRC
		"セシリア・イマーグリーン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #語学", //TAG
		"R", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"緑", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>海を越えたお茶会<br>相手のステージに[#JPか#ID]を持つホロメンがいる間、このホロメンのアーツ+30。", //KEYWORD
		"緑◇<br>マルチリンガル<br>80黄+50<br>自分の#語学を持つバックホロメン1人を選ぶ。自分のエールデッキから、選んだホロメンと同色のエール1枚を公開し、選んだホロメンに送る。そしてエールデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-032", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-032_C.png", //SRC
		"一条莉々華", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #料理 #語学", //TAG
		"C", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"赤", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>こんりり<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP04-033", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-033_U.png", //SRC
		"一条莉々華", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #料理 #語学", //TAG
		"U", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"赤", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"赤<br>莉々華スタンバイ<br>20", //ART1
		"赤◇<br>リミットオーバー<br>30<br>このターンに自分が〈限界飯〉を使っていた時、相手のコラボホロメンに特殊ダメージ20を与える。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-034", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-034_C.png", //SRC
		"一条莉々華", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #料理 #語学", //TAG
		"C", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"赤", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"赤<br>Let's Dance<br>40", //ART1
		"赤◇<br>Subscribe or Die!<br>60", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-035", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-035_U.png", //SRC
		"一条莉々華", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #料理 #語学", //TAG
		"U", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"赤", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>限界飯料理人<br>自分のアーカイブの〈限界飯〉1枚を手札に戻せる。", //KEYWORD
		"赤赤<br>社長パンチ<br>50<br>相手のコラボホロメンに特殊ダメージ20を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-036", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-036_R.png", //SRC
		"一条莉々華", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #料理 #語学", //TAG
		"R", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"赤", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>おいしいもの独り占め<br>相手のコラボホロメンに特殊ダメージ20を与える。", //KEYWORD
		"◇<br>いひひっ<br>30<br>このアーツの対象が相手のコラボホロメンの時、自分のデッキを1枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-037", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-037_RR.png", //SRC
		"一条莉々華", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #料理 #語学", //TAG
		"RR", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"赤", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>KPG<br>サイコロを1回振れる:4以上の時、相手のコラボホロメンがいないなら、相手は、自身のバックホロメン1人をコラボポジションに移動させる(移動はコラボとしては扱わない)。", //KEYWORD
		"赤◇◇<br>お? 喧嘩する?<br>80黄+50<br>相手のセンターホロメンに特殊ダメージ50を与える。その後、このターンに自分が〈限界飯〉を使っていた時、相手のセンターホロメンかコラボホロメンに特殊ダメージ30を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-038", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-038_R.png", //SRC
		"宝鐘マリン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #絵 #海", //TAG
		"R", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"赤", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>どこ見ちゃってるのかな~!!♥♡<br>相手のセンターホロメンとコラボホロメンに特殊ダメージ10を与える。", //KEYWORD
		"赤◇<br>えっち♥♥<br>50+緑+50<br>このホロメンに重なっているホロメン1枚につき、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-039", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-039_C.png", //SRC
		"カエラ・コヴァルスキア", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"C", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"赤", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>おはエラ<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP04-040", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-040_C.png", //SRC
		"カエラ・コヴァルスキア", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"C", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"赤", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>When Life is Hard<br>30", //ART1
		"赤◇<br>DAHLAH<br>50", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-041", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-041_U.png", //SRC
		"カエラ・コヴァルスキア", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"U", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"赤", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>JDON my soul<br>自分のアーカイブのツール1枚を手札に戻せる。", //KEYWORD
		"◇<br>サイレント笑い<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-042", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-042_RR.png", //SRC
		"カエラ・コヴァルスキア", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"RR", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"赤", //COLOR
		"240", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"赤<br>holoh3ro<br>30<br>自分のステージにこのホロメン以外の#ID3期生を持つホロメンがいる時、自分のデッキを1枚引く。", //ART1
		"赤◇◇<br>お墨付きの一品<br>90<br>自分の#カエラ'sアームズを持つツールが付いているホロメンがいる時、相手のコラボホロメンに特殊ダメージ30を与える。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP04-043", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-043_C.png", //SRC
		"雪花ラミィ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ハーフエルフ #お酒", //TAG
		"C", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"青", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>こんらみ~<br>20<br>相手のホロメン1人に特殊ダメージ10を与える。ただし、ダウンしても相手のライフは減らない。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP04-044", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-044_U.png", //SRC
		"雪花ラミィ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ハーフエルフ #お酒", //TAG
		"U", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"青", //COLOR
		"80", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>Snow flower<br>自分の〈雪民〉が付いている〈雪花ラミィ〉がいない時、自分のデッキから、〈雪民〉1枚を公開し、自分の〈雪花ラミィ〉に付ける。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>うぅ…<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-045", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-045_C.png", //SRC
		"雪花ラミィ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ハーフエルフ #お酒", //TAG
		"C", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"青", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"青<br>おつらみ<br>30", //ART1
		"青◇<br>ボスが攻略できな~い<br>50", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-046", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-046_U.png", //SRC
		"雪花ラミィ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ハーフエルフ #お酒", //TAG
		"U", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"青", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>いっぱい頑張るよ!<br>30<br>自分のファンが付いているホロメンがいる時、相手のホロメン1人に特殊ダメージ10を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-047", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-047_R.png", //SRC
		"雪花ラミィ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ハーフエルフ #お酒", //TAG
		"R", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"青", //COLOR
		"120", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>fleur<br>自分の〈雪民〉が付いている〈雪花ラミィ〉がいる時、相手のホロメン1人に特殊ダメージ20を与える。ただし、ダウンしても相手のライフは減らない。", //KEYWORD
		"青◇<br>雪が煌く花束<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-048", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-048_RR.png", //SRC
		"雪花ラミィ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ハーフエルフ #お酒", //TAG
		"RR", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"青", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ユニーリアの令嬢<br>自分のエールデッキの上から1枚を、自分の〈雪民〉が付いている〈雪花ラミィ〉に送る。", //KEYWORD
		"青◇◇<br>今日も祝福がありますように<br>130赤+50<br>このホロメンのエール1枚をアーカイブできる:相手のセンターホロメンかバックホロメン1人に特殊ダメージ30を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-049", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-049_R.png", //SRC
		"ムーナ・ホシノヴァ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #歌", //TAG
		"R", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"青", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>月と星のステージ<br>50白+50", //ART1
		"青◇◇<br>Shining Moon<br>80+白+50<br>相手のバックホロメン1人に特殊ダメージ20を与える。その後、自分のステージにこのホロメンと異なる色のホロメンがいる時、このアーツ+50。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-050", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-050_C.png", //SRC
		"シオリ・ノヴェラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent", //TAG
		"C", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"青", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>しおり~ん!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP04-051", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-051_C.png", //SRC
		"シオリ・ノヴェラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent", //TAG
		"C", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"青", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"青<br>それって素敵な物語だと思わない?<br>30", //ART1
		"◇◇<br>尽きない知識欲<br>50", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-052", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-052_U.png", //SRC
		"シオリ・ノヴェラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent", //TAG
		"U", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"青", //COLOR
		"120", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>脱獄計画<br>相手のバックホロメン1人に特殊ダメージ20を与える。ただし、ダウンしても相手のライフは減らない。", //KEYWORD
		"◇<br>魅力的な物語<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-053", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-053_RR.png", //SRC
		"シオリ・ノヴェラ", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent", //TAG
		"RR", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"青", //COLOR
		"230", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>禁断の知識<br>自分のエールデッキの上から1枚を、自分の#ENを持つホロメンに送る。", //KEYWORD
		"青◇◇<br>思い出の栞<br>70<br>自分のホロパワーの上から1枚を公開できる:公開したカードが#ENを持つホロメンの時、相手のホロメン1人に特殊ダメージ20を与える。そして公開したカードを裏向きにしてホロパワーの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP04-054", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-054_C.png", //SRC
		"ラプラス・ダークネス", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #シューター", //TAG
		"C", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"紫", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>貴様ら、刮目せよ!!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP04-055", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-055_U.png", //SRC
		"ラプラス・ダークネス", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #シューター", //TAG
		"U", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"紫", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>そこに跪け!<br>サイコロを1回振れる:3以上の時、相手のバックホロメン1人をお休みさせる。", //KEYWORD
		"紫<br>我ら、エデンの星を統べる者!<br>30+<br>相手のお休みしているホロメン1人につき、このアーツ+10。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-056", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-056_C_02.png", //SRC
		"ラプラス・ダークネス", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #シューター", //TAG
		"C", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"紫", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"紫<br>いちごだいすき!<br>40", //ART1
		"紫紫<br>ぷらすめいと諸君いつもありがとう<br>70", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-057", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-057_U.png", //SRC
		"ラプラス・ダークネス", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #シューター", //TAG
		"U", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"紫", //COLOR
		"130", //HP
		"1st", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>holoX集合<br>サイコロを1回振れる:奇数の時、自分のアーカイブの#秘密結社holoXを持つホロメン1枚を手札に戻す。偶数の時、自分のアーカイブの#秘密結社holoXを持つホロメン1枚をデッキの上に戻す。", //KEYWORD
		"◇<br>最高のステージ魅せてやるからな!!<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-058", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-058_R.png", //SRC
		"ラプラス・ダークネス", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #シューター", //TAG
		"R", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"紫", //COLOR
		"140", //HP
		"1st", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>貴様の運命試してみるか?<br>サイコロを3回振れる:相手のセンターホロメンに、奇数が出た回数1回につき、特殊ダメージ10を与える。", //KEYWORD
		"紫<br>吾輩に勝つつもりか?<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-059", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-059_RR.png", //SRC
		"ラプラス・ダークネス", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #シューター", //TAG
		"RR", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"紫", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>Yes My Dark!<br>自分の手札1枚をアーカイブすることで、サイコロを3回振れる:奇数が出た回数1回につき、自分のデッキを1枚引く。自分のブルームエフェクト「Yes My Dark!」はターンに1回しか使えない。", //KEYWORD
		"紫◇◇<br>吾輩最強伝説<br>120青+50<br>相手のセンターホロメンに、このターンに自分が能力でサイコロを振った回数1回につき、特殊ダメージ10を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-060", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-060_R.png", //SRC
		"紫咲シオン", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生", //TAG
		"R", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"紫", //COLOR
		"240", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>エールリバース<br>相手のアーカイブのエール1枚を、相手のセンターホロメンに送れる。", //KEYWORD
		"紫◇<br>ゲーム配信中<br>40<br>相手のセンターホロメンとコラボホロメンに、相手のセンターホロメンのエール1枚につき、特殊ダメージ10を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP04-061", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-061_R.png", //SRC
		"クレイジー・オリー", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID2期生 #語学", //TAG
		"R", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"紫", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>オリーを見てください!<br>自分のSP推しスキル「蘇るオリー」でBloomした時、自分の〈クレイジー・オリー〉1人のHPすべて回復。", //KEYWORD
		"紫◇<br>HOLOROの魂<br>80+緑+50<br>自分のステージのこのホロメン以外の#ID2期生を持つ2ndホロメン1人につき、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-062", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-062_R.png", //SRC
		"森カリオペ", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #歌", //TAG
		"R", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"紫", //COLOR
		"240", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>永遠の休息<br>[センターポジション・コラボポジション限定]このホロメンに〈森カリオペの鎌〉か〈Death-sensei〉が付いている間、自分の#Mythを持つセンターホロメンのアーツ+30。", //KEYWORD
		"紫◇<br>最期の一杯<br>50<br>自分のデッキの上から2枚を見る。その中から、1枚をアーカイブする。そして残ったカードをデッキの上に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP04-063", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-063_C.png", //SRC
		"古石ビジュー", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ベイビー", //TAG
		"C", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"紫", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>キラキラ コセキ!<br>相手のターンで、このホロメンがダウンした時、自分のデッキを1枚引く。", //KEYWORD
		"◇<br>ボンビジュー!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP04-064", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-064_C.png", //SRC
		"古石ビジュー", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ベイビー", //TAG
		"C", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"紫", //COLOR
		"180", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>煌く宝石<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-065", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-065_U.png", //SRC
		"古石ビジュー", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ベイビー", //TAG
		"U", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"紫", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>絶世の輝き<br>自分のホロメンの赤エール1枚をアーカイブできる:自分のデッキを2枚引く。", //KEYWORD
		"紫<br>鉱石と採掘者<br>30+<br>自分のアーカイブに赤エールがある時、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-066", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-066_RR.png", //SRC
		"古石ビジュー", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ベイビー", //TAG
		"RR", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"紫", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>『感情結晶体』<br>自分の手札を数えて、自分の手札すべてをアーカイブできる:アーカイブしたカード1枚につき、自分のデッキを1枚引く。自分のブルームエフェクト「『感情結晶体』」はターンに1回しか使えない。", //KEYWORD
		"紫◇<br>この輝きが、伝わればいいな<br>80+緑+50<br>相手のアーカイブのエール1枚につき、このアーツ+10。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-067", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-067_C.png", //SRC
		"大空スバル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #トリ", //TAG
		"C", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"黄", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"黄<br>あじまる! あじまる!<br>20", //ART1
		"黄◇◇<br>ちわーす! ホロライブ2期生 大空スバルっス!!<br>60", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP04-068", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-068_U.png", //SRC
		"大空スバル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #トリ", //TAG
		"U", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"黄", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>大空スバル盛り合わせセット<br>[センターポジション・コラボポジション限定]このホロメンが相手の1stホロメンから受けるダメージ-20。", //KEYWORD
		"◇<br>スバルからきみへ!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-069", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-069_C.png", //SRC
		"大空スバル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #トリ", //TAG
		"C", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"黄", //COLOR
		"190", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"黄<br>おはようスバル<br>30", //ART1
		"黄◇<br>眠いんデスケド<br>50", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-070", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-070_U.png", //SRC
		"大空スバル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #トリ", //TAG
		"U", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"黄", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>全力で頑張るから<br>自分のホロメン1人を選ぶ。このターンの間、選んだホロメンのエール1枚につき、選んだホロメンのアーツ+10。ただし、数える枚数は3枚まで。", //KEYWORD
		"◇<br>いっぱい応援して、楽しんでね!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-071", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-071_R.png", //SRC
		"大空スバル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #トリ", //TAG
		"R", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"黄", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"黄<br>しゅばっ!<br>20<br>自分のエールデッキの上から1枚を、このホロメンに送る。", //ART1
		"黄◇◇<br>最強で楽しい毎日<br>90", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-072", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-072_RR.png", //SRC
		"大空スバル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #歌 #トリ", //TAG
		"RR", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"黄", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>サンライトステージ<br>自分のアーカイブの黄エール1枚を自分のホロメンに送れる。", //KEYWORD
		"黄黄◇<br>太陽少女<br>100+白+50<br>お互いのステージのエール1枚につき、このアーツ+10。ただし、数える枚数は8枚まで。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-073", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-073_C.png", //SRC
		"アーニャ・メルフィッサ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID2期生 #語学", //TAG
		"C", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"黄", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>おはよー!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP04-074", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-074_U.png", //SRC
		"アーニャ・メルフィッサ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID2期生 #語学", //TAG
		"U", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"黄", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>A Day at the Café<br>[センターポジション限定]このホロメンと自分のコラボホロメンが受けるダメージ-10。", //KEYWORD
		"黄<br>隣座りますか?<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-075", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-075_C.png", //SRC
		"アーニャ・メルフィッサ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID2期生 #語学", //TAG
		"C", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"黄", //COLOR
		"180", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"黄<br>悪魔の招待<br>30", //ART1
		"黄◇<br>悪魔の囁き<br>50", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-076", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-076_U.png", //SRC
		"アーニャ・メルフィッサ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID2期生 #語学", //TAG
		"U", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"黄", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>私から皆さんへの歌<br>自分のアーカイブの〈古代武器〉1枚を自分の〈アーニャ・メルフィッサ〉に付けられる。", //KEYWORD
		"◇<br>応援、よろしくね!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-077", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-077_R.png", //SRC
		"アーニャ・メルフィッサ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID2期生 #語学", //TAG
		"R", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"黄", //COLOR
		"180", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>ガラス越しの庭園<br>相手のターンで、このホロメンがダウンした時、このホロメンを含め重なっているホロメンの中から1枚を手札に戻す。", //KEYWORD
		"黄◇<br>黄色い薔薇<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-078", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-078_RR.png", //SRC
		"アーニャ・メルフィッサ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID2期生 #語学", //TAG
		"RR", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"黄", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>宝物みつけた<br>[センターポジション・コラボポジション限定]自分の〈古代武器〉が付いているセンターホロメンの〈アーニャ・メルフィッサ〉のアーツに必要な黄-1。", //KEYWORD
		"黄黄◇◇<br>ダンジョンアドベンチャー<br>160赤+50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-079", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-079_C.png", //SRC
		"夏色まつり", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #シューター", //TAG
		"C", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"黄", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>わっしょ~い!<br>相手のターンで、このホロメンがダウンした時、このホロメンのエール1枚を、自分の他のホロメンに付け替えられる。", //KEYWORD
		"◇<br>ホロライブの清楚担当<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP04-080", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-080_C.png", //SRC
		"夏色まつり", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #シューター", //TAG
		"C", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"黄", //COLOR
		"180", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>夏色応援団<br>30", //ART1
		"◇◇<br>戦え! 血を血で洗え!<br>50", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-081", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-081_U.png", //SRC
		"夏色まつり", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #シューター", //TAG
		"U", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"黄", //COLOR
		"120", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>大好きな君に届くように<br>自分のエールデッキから、黄エール1枚を公開し、このホロメンに送る。そしてエールデッキをシャッフルする。", //KEYWORD
		"黄<br>全力で歌うよッ!!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-082", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-082_RR.png", //SRC
		"夏色まつり", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #シューター", //TAG
		"RR", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"黄", //COLOR
		"180", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>レッツ ショッピング<br>自分のステージの異なるカード名の#1期生を持つホロメン1人につき、サイコロを1回振れる:4以上が出た回数1回につき、自分のエールデッキの上から1枚をこのホロメンに送る。", //KEYWORD
		"黄<br>お気に入りみつけた<br>60+白+50<br>このホロメンのエール1枚につき、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-083", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-083_C.png", //SRC
		"桃鈴ねね", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #歌 #絵", //TAG
		"C", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"黄", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>こんねね~<br>10<br>自分のステージのホロメンが5人以下の時、自分のデッキから、#5期生を持つDebutホロメン1枚を公開し、ステージに出せる。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP04-084", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-084_C.png", //SRC
		"桃鈴ねね", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #歌 #絵", //TAG
		"C", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"黄", //COLOR
		"190", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>はぁ~ん<br>30", //ART1
		"黄◇<br>またねね<br>50", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-085", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-085_U.png", //SRC
		"桃鈴ねね", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #歌 #絵", //TAG
		"U", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"黄", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>最高の気分!!!!!!!!!!!!!!<br>自分のエールデッキから、自分のステージの#5期生を持つホロメン1人と同色のエール1枚を公開し、自分の#5期生を持つホロメンに送る。そしてエールデッキをシャッフルする。", //KEYWORD
		"◇<br>いっぱいがんばるぞい!!!!!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-086", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-086_RR.png", //SRC
		"桃鈴ねね", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #歌 #絵", //TAG
		"RR", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"黄", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>ハズバンドいっぱい<br>50白+50", //ART1
		"青黄<br>ギラギラパワー<br>50+白+50<br>自分のアーカイブのエール1枚につき、このアーツ+20。ただし、数える枚数は5枚まで。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-087", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-087_C.png", //SRC
		"エリザベス・ローズ・ブラッドフレイム", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #歌", //TAG
		"C", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"◇", //COLOR
		"140", //HP
		"Spot", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>『緋色の女王』<br>[コラボポジション限定]自分のDebutホロメンがセンターポジションで受けるダメージ-20。", //KEYWORD
		"◇◇<br>ERB<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはBloomできない", //EXTRA
		"" //BAN
		],
	[
		"hBP04-088", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-088_C.png", //SRC
		"ジジ・ムリン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice", //TAG
		"C", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"◇", //COLOR
		"130", //HP
		"Spot", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>え? でも面白かったじゃん!<br>相手のターンで、このホロメンがダウンした時、自分のエールデッキの上から1枚を自分のホロメンに送る。", //KEYWORD
		"◇<br>怒らないでよ!<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはBloomできない", //EXTRA
		"" //BAN
		],
	[
		"hBP04-089", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-089_U.png", //SRC
		"ツートンカラーパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のステージに色が1色で異なる色のホロメンが2人以上いなければ使えない。<br><br>自分のステージの色が1色で異なる色のホロメン2人を選ぶ。自分のデッキから、Buzz以外のそれぞれ選んだホロメンと同色の1stホロメン1枚ずつを公開し、手札に加える。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP04-090", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-090_U.png", //SRC
		"作業用パソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、ホロメン1枚と[ツールかマスコットかファン]1枚を公開し、公開したカードを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP04-091", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-091_U.png", //SRC
		"限界飯", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"#食べ物", //TAG
		"U", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このターンの間、自分の〈一条莉々華〉1人のアーツに必要な◇-1。自分の〈限界飯〉はターンに1回しか使えない。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-092", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-092_U.png", //SRC
		"ねぽらぼ", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、#5期生を持つホロメンを好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP04-093", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-093_U.png", //SRC
		"ホロライブ2期生", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、#2期生を持つホロメンを好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP04-094", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-094_U.png", //SRC
		"まいたけダンス", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"#きのこ", //TAG
		"U", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分の〈儒烏風亭らでん〉1人を選ぶ。自分のステージのエール1~2枚を、選んだホロメンに付け替えられる。その後、選んだホロメンにエールが3枚以上付いている時、このターンの間、選んだホロメンのアーツ+10。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-095", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-095_U.png", //SRC
		"マスコットキャッチャー", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキから、マスコット1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP04-096", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-096_U.png", //SRC
		"Advent", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、#Adventを持つホロメンを好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP04-097", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-097_U.png", //SRC
		"緑の試験管", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"#こよラボ", //TAG
		"U", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このツールが付いているホロメンのアーツ+10。<br><br>◆1st以上の〈博衣こより〉に付いていたら能力追加<br>自分のメインステップで、このツールが付いているホロメンのエール1枚をアーカイブできる:自分のお休みしている#秘密結社holoXを持つホロメン1人をアクティブにする。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-098", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-098_U.png", //SRC
		"鍛冶ハンマー", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"#カエラ'sアームズ", //TAG
		"U", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このツールが付いているホロメンのアーツ+10。<br><br>◆#ID3期生を持つ1st以上のホロメンに付いていたら能力追加<br>このツールが付いているホロメンのアーツ+10。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-099", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-099_U.png", //SRC
		"古代武器", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"相手のターンで、このツールが付いているホロメンがダウンした時、自分の手札1枚をアーカイブできる:このツールを手札に戻す。<br><br>◆1st以上の〈アーニャ・メルフィッサ〉に付いていたら能力追加<br>自分のステージの〈古代武器〉1枚につき、このツールが付いているホロメンのアーツ+10。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-100", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-100_C.png", //SRC
		"ココロ", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"#こよラボ", //TAG
		"C", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのHP+20。<br><br>◆〈博衣こより〉に付いていたら能力追加<br>このマスコットが付いているホロメンがコラボした時、このターンの間、このホロメンのアーツ+10。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-101", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-101_S.png", //SRC
		"だいふく", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのアーツ+10。<br><br>◆〈雪花ラミィ〉に付いていたら能力追加<br>このマスコットが付いているホロメンのHP+20。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-102", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-102_S.png", //SRC
		"やめなー", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのアーツ+10。<br><br>◆#5期生を持つ1st以上のホロメンに付いていたら能力追加<br>[バックポジション限定]このマスコットが付いているホロメンは相手からダメージを受けない。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-103", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-103_S.png", //SRC
		"カラス", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"", //COLOR
		"S", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのアーツ+10。<br><br>◆〈ラプラス・ダークネス〉に付いていたら能力追加<br>[コラボポジション限定][ターンに1回]自分のメインステップで、サイコロを1回振れる:奇数の時、このマスコットが付いているホロメンをバックポジションに移動する。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-104", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-104_S.png", //SRC
		"スバルドダック", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"S", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのHP+20。<br><br>◆〈大空スバル〉に付いていたら能力追加<br>お互いのステージのエールが合計10枚以上ある間、このマスコットが付いているホロメンのアーツ+20。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-105", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-105_S.png", //SRC
		"こよりの助手くん", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"#こよラボ", //TAG
		"", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このファンをホロメンに手札かアーカイブから付けた時、自分のステージのエール1枚を、このファンが付いているホロメンに付け替えられる。<br><br>このファンは、自分の〈博衣こより〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-106", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-106_U.png", //SRC
		"雪民", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このファンが付いているホロメンが、相手のセンターホロメンに与える特殊ダメージ+10。<br><br>このファンは、自分の〈雪花ラミィ〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-084", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-084_U.png", //SRC
		"みっころね24", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「キュリアスユニバース」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを2枚引き、サイコロを1回振る:3か5か6の時、自分のデッキから、Debutホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。2か4の時、自分のデッキを1枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP01-009", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-009_C.png", //SRC
		"天音かなた", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #歌", //TAG
		"C", //RARE
		"スタートデッキ 白 天音かなた", //PRODUCT
		"白", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"白<br>こんかなた~<br>40<br>このアーツは、相手のセンターホロメンしか対象にできない。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-011", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-011_C.png", //SRC
		"天音かなた", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #歌", //TAG
		"C", //RARE
		"スタートデッキ 白 天音かなた", //PRODUCT
		"白", //COLOR
		"150", //HP
		"1st", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"白<br>塩対応かなたそ<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-013", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-013_R.png", //SRC
		"天音かなた", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #歌", //TAG
		"R", //RARE
		"スタートデッキ 白 天音かなた", //PRODUCT
		"白", //COLOR
		"100", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>天使のお仕事<br>相手のセンターホロメンに特殊ダメージ30を与える(ダウンしても相手のライフは減らない)。", //KEYWORD
		"白◇<br>エンジェルステージ<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-108", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-108_U.png", //SRC
		"じゃあ敵だね", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"スタートデッキ 白 天音かなた", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"相手のセンターホロメンとバックホロメン1人を交代させる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP01-116", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-116_C.png", //SRC
		"うぱお", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 白 天音かなた", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのアーツ+10。<br><br>◆〈天音かなた〉に付いていたら能力追加<br>[ターンに1回]相手のターンで、このマスコットが付いているホロメンがダメージを受けた時、相手のセンターホロメンに特殊ダメージ20を与える。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-084", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-084_U.png", //SRC
		"みっころね24", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"スタートデッキ 白 天音かなた", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを2枚引き、サイコロを1回振る:3か5か6の時、自分のデッキから、Debutホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。2か4の時、自分のデッキを1枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-017", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-017_C.png", //SRC
		"マネちゃん", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 白 天音かなた", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに1枚以上なければ使えない。<br><br>自分の手札すべてをデッキに戻してシャッフルする。そして自分のデッキを5枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD08-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD08/hSD08-001_OC.png", //SRC
		"天音かなた", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OC", //RARE
		"スタートデッキ 白 天音かなた", //PRODUCT
		"白", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>ホワイトマイク<br>[ターンに1回]このターンの間、自分の白センターホロメンのアーツ+20。", //SKILL
		"[ホロパワー:-1]<br>クイックガード<br>[ゲームに1回]相手のターンで、自分の白ホロメンが相手からダメージを受ける時に使える:そのホロメン1人が受けるダメージ-20。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD08-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD08/hSD08-002_U.png", //SRC
		"天音かなた", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #歌 #サマー", //TAG
		"U", //RARE
		"スタートデッキ 白 天音かなた", //PRODUCT
		"白", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ホロサマー<br>自分のデッキの上から5枚を見る。その中から、#サマーを持つDebutホロメン1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //KEYWORD
		"◇<br>浴衣似合うでしょ<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD08-003", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD08/hSD08-003_R.png", //SRC
		"天音かなた", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #歌", //TAG
		"R", //RARE
		"スタートデッキ 白 天音かなた", //PRODUCT
		"白", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>相談のるよ<br>自分のデッキから、#4期生を持つDebutホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"白◇◇<br>みんなのスパダリ<br>100+緑+50<br>自分のステージの#サマーを持つホロメン1人につき、このアーツ+10。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD08-004", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD08/hSD08-004_RR.png", //SRC
		"天音かなた", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #歌", //TAG
		"RR", //RARE
		"スタートデッキ 白 天音かなた", //PRODUCT
		"白", //COLOR
		"180", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>エンジェルウィンド<br>[センターポジション限定]自分のコラボポジションの#4期生を持つDebutホロメンのアーツ+40。", //KEYWORD
		"白白◇<br>きみの背中に追いつけるように<br>120赤+50<br>[ターンに1回]このアーツで相手のセンターホロメンをダウンさせた時、相手の2ndホロメン1人に特殊ダメージ40を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD08-005", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD08/hSD08-005_C.png", //SRC
		"姫森ルーナ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #ベイビー #サマー", //TAG
		"C", //RARE
		"スタートデッキ 白 天音かなた", //PRODUCT
		"白", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>なんでも入る巾着<br>[コラボポジション限定]相手のターンで、自分のホロメンがダウンした時、自分のライフが相手以下なら、自分のアーカイブのカード名に「パソコン」を含むアイテム1枚を手札に戻せる。", //KEYWORD
		"◇<br>お祭りなのら<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD08-006", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD08/hSD08-006_C.png", //SRC
		"常闇トワ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #歌 #シューター #サマー", //TAG
		"C", //RARE
		"スタートデッキ 白 天音かなた", //PRODUCT
		"紫", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>花火見ていく?<br>相手のセンターホロメンに特殊ダメージ10を与える。自分が後攻で最初のターンなら、かわりに、相手のセンターホロメンに特殊ダメージ20を与える。", //KEYWORD
		"◇<br>トワに見惚れちゃった?<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD08-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD08/hSD08-007_C.png", //SRC
		"角巻わため", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #ケモミミ #歌 #サマー", //TAG
		"C", //RARE
		"スタートデッキ 白 天音かなた", //PRODUCT
		"黄", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>みんなと夏祭り<br>自分のアーカイブのエール1枚を自分の#4期生を持つ2ndホロメンに送れる。", //KEYWORD
		"◇<br>わたあめおいしいねぇ<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hY01-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY01-001_C.png", //SRC
		"白エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 白 天音かなた", //PRODUCT
		"白", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-093", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD08/hBP03-093_U_02.png", //SRC
		"ホロライブ4期生", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"スタートデッキ 白 天音かなた", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、#4期生を持つホロメンを好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-016", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD08/hSD01-016_02_C.png", //SRC
		"春先のどか", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 白 天音かなた", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを3枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP01-108", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-108_U.png", //SRC
		"じゃあ敵だね", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"スタートデッキ 赤 宝鐘マリン", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"相手のセンターホロメンとバックホロメン1人を交代させる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP02-028", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-028_C.png", //SRC
		"宝鐘マリン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #絵 #海", //TAG
		"C", //RARE
		"スタートデッキ 赤 宝鐘マリン", //PRODUCT
		"赤", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>宝鐘海賊団船長の宝鐘マリンですぅー!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP02-030", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-030_C.png", //SRC
		"宝鐘マリン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #絵 #海", //TAG
		"C", //RARE
		"スタートデッキ 赤 宝鐘マリン", //PRODUCT
		"赤", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"赤<br>船長、何されちゃうのかな?<br>40", //ART1
		"赤◇<br>もう、どスケベ♥<br>60", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-032", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-032_R.png", //SRC
		"宝鐘マリン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #絵 #海", //TAG
		"R", //RARE
		"スタートデッキ 赤 宝鐘マリン", //PRODUCT
		"赤", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>宝鐘の海賊団<br>自分のデッキから、〈宝鐘マリン〉1枚を公開し、手札に加える。そしてデッキをシャッフルする。自分のブルームエフェクト「宝鐘の海賊団」はターンに1回しか使えない。", //KEYWORD
		"◇◇<br>ヨーソロー<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-084", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-084_U.png", //SRC
		"みっころね24", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"スタートデッキ 赤 宝鐘マリン", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを2枚引き、サイコロを1回振る:3か5か6の時、自分のデッキから、Debutホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。2か4の時、自分のデッキを1枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP02-095", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-095_C.png", //SRC
		"ドクロくん", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 赤 宝鐘マリン", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのアーツ+10。<br><br>◆〈宝鐘マリン〉に付いていたら能力追加<br>[センターポジション限定]このマスコットが付いているホロメンがBloomした時、自分のデッキを1枚引く。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD01-017", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-017_C.png", //SRC
		"マネちゃん", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 赤 宝鐘マリン", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに1枚以上なければ使えない。<br><br>自分の手札すべてをデッキに戻してシャッフルする。そして自分のデッキを5枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD09-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD09/hSD09-001_OC.png", //SRC
		"宝鐘マリン", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OC", //RARE
		"スタートデッキ 赤 宝鐘マリン", //PRODUCT
		"赤", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>レッドマイク<br>[ターンに1回]このターンの間、自分の赤センターホロメンのアーツ+20。", //SKILL
		"[ホロパワー:-1]<br>さあ!もう一度!<br>[ゲームに1回]自分のアーカイブの赤ホロメン1枚を手札に戻す。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD09-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD09/hSD09-002_U.png", //SRC
		"宝鐘マリン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #絵 #海 #サマー", //TAG
		"U", //RARE
		"スタートデッキ 赤 宝鐘マリン", //PRODUCT
		"赤", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ホロサマー<br>自分のデッキの上から5枚を見る。その中から、#サマーを持つDebutホロメン1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //KEYWORD
		"◇<br>船長も一緒にい・か・が?<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD09-003", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD09/hSD09-003_R.png", //SRC
		"宝鐘マリン", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #絵 #海", //TAG
		"R", //RARE
		"スタートデッキ 赤 宝鐘マリン", //PRODUCT
		"赤", //COLOR
		"240", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>みんな優勝するぞ<br>相手のセンターホロメンに、自分のステージの異なるカード名の#3期生を持つホロメン1人につき、特殊ダメージ10を与える。", //KEYWORD
		"赤◇<br>マリンに任せろってマジで<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hSD09-004", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD09/hSD09-004_RR.png", //SRC
		"宝鐘マリン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #絵 #海", //TAG
		"RR", //RARE
		"スタートデッキ 赤 宝鐘マリン", //PRODUCT
		"赤", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"赤<br>3期生の絆<br>60黄+50<br>自分のステージに〈宝鐘マリン〉以外の#3期生を持つホロメンがいるなら、自分のデッキを1枚引く。", //ART1
		"赤赤◇<br>キミたちと水平線の向こう側へ<br>120黄+50<br>相手のセンターホロメンとコラボホロメンに、自分のステージの異なるカード名の#3期生を持つホロメン1人につき、特殊ダメージ10を与える。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD09-005", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD09/hSD09-005_C.png", //SRC
		"白銀ノエル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #お酒 #サマー", //TAG
		"C", //RARE
		"スタートデッキ 赤 宝鐘マリン", //PRODUCT
		"白", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>3期生の海の家<br>このターンの間、自分のステージの異なるカード名の#3期生を持つホロメン1人につき、自分のセンターポジションの2ndホロメンのアーツ+10。", //KEYWORD
		"◇<br>夏が来たぞー!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD09-006", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD09/hSD09-006_C.png", //SRC
		"兎田ぺこら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ケモミミ #サマー", //TAG
		"C", //RARE
		"スタートデッキ 赤 宝鐘マリン", //PRODUCT
		"緑", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>あんたたち働くぺこー!<br>自分が後攻で最初のターンなら、自分のエールデッキの上から1枚を、自分の#3期生を持つホロメンに送る。", //KEYWORD
		"◇<br>ご注文のかき氷ぺこ!<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD09-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD09/hSD09-007_C.png", //SRC
		"不知火フレア", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ハーフエルフ #サマー", //TAG
		"C", //RARE
		"スタートデッキ 赤 宝鐘マリン", //PRODUCT
		"黄", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>クールダウンしよ<br>[コラボポジション限定]相手のターンで、このホロメンがダウンした時、自分のライフが相手より少ないなら、自分の減るライフ-1。", //KEYWORD
		"◇◇◇<br>冷たいものお待ちどうさま♪<br>80", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hY03-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY03-001_C.png", //SRC
		"赤エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 赤 宝鐘マリン", //PRODUCT
		"赤", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-085", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD09/hBP02-085_U_02.png", //SRC
		"HOLOLIVE FANTASY", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"スタートデッキ 赤 宝鐘マリン", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、#3期生を持つホロメンを好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-016", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD08/hSD01-016_02_C.png", //SRC
		"春先のどか", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 赤 宝鐘マリン", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを3枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP01-032", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP01-032_02_C.png", //SRC
		"アキ・ローゼンタール", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #ハーフエルフ #お酒", //TAG
		"C", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"緑", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>アロ~ナ!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-038", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP01-038_02_C.png", //SRC
		"兎田ぺこら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ケモミミ", //TAG
		"C", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"緑", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"緑<br>こんぺこー!<br>20+<br>サイコロを1回振れる:偶数の時、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-052", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP01-052_02_C.png", //SRC
		"アイラニ・イオフィフティーン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #絵", //TAG
		"C", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"緑", //COLOR
		"70", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>スラマッパギ!<br>10<br>自分のステージのエール1枚を、自分の#IDを持つホロメンに付け替えられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-068", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP01-068_02_C.png", //SRC
		"尾丸ポルカ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ケモミミ", //TAG
		"C", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"赤", //COLOR
		"70", //HP
		"Debut", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>ポルカおるよ!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-076", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP01-076_02_C.png", //SRC
		"星街すいせい", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"C", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"青", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>スターの原石<br>20<br>相手のバックホロメン1人に特殊ダメージ10を与える(ダウンしても相手のライフは減らない)。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-082", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP01-082_02_C.png", //SRC
		"こぼ・かなえる", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"C", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"青", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"青<br>ぼこぼこぼこぼ<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-114", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-114_C.png", //SRC
		"石の斧", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■このツールが付いているホロメンのアーツ+20。<br>■このツールが付いているホロメンがアーツを使った時、このホロメンに特殊ダメージ10を与える。<br><br>◆1st以上の〈アキ・ローゼンタール〉に付いていたら能力追加<br>[ターンに1回]自分の能力で、このホロメンが回復した時、自分のデッキを1枚引く。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-126", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-126_C.png", //SRC
		"座員", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■このファンが付いているホロメンがアーツを使う時、このファンを赤エールとしても扱う。<br>■このファンが付いているホロメンが受けるダメージ+10。<br><br>このファンは、自分の〈尾丸ポルカ〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-008", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP02-008_02_C.png", //SRC
		"白上フブキ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #ゲーマーズ #ケモミミ #絵", //TAG
		"C", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"白", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>こんこんきーつね!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP02-014", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP02-014_02_C.png", //SRC
		"白銀ノエル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #お酒", //TAG
		"C", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"白", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>こんまっする~!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP02-065", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP02-065_02_C.png", //SRC
		"ネリッサ・レイヴンクロフト", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #歌 #トリ", //TAG
		"C", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"紫", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>Hiya darlings!<br>30+<br>このホロメンに赤エールが付いている時、このアーツ+10。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP05-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-001_OSR.png", //SRC
		"白銀ノエル", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"白", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>白銀の騎士達<br>[ターンに1回]自分のホロメンが相手のホロメンをダウンさせた時に使える:自分のデッキから、#3期生を持つホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SKILL
		"[ホロパワー:-2]<br>スーパーまずった太郎<br>[ゲームに1回]相手のターンで、自分の#3期生を持つホロメンがダウンした時に使える:自分の減るライフ-1。その後、そのホロメンがBuzzホロメンか2ndホロメンなら、自分のデッキを2枚引く。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-002_OSR.png", //SRC
		"アイラニ・イオフィフティーン", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"緑", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-1]<br>IOFORIA~!<br>[ターンに1回]相手のターンで、自分の#ID1期生を持つホロメンが相手からダメージを受ける時に使える:そのホロメンのエール1枚を自分の他の#ID1期生を持つホロメンに付け替える。", //SKILL
		"[ホロパワー:-3]<br>Kekuatan Iofi<br>[ゲームに1回]自分のステージのエール2枚をアーカイブすることで、自分のデッキから、#ID1期生を持つホロメン2枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-003", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-003_OSR.png", //SRC
		"尾丸ポルカ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"赤", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>ポルカの伝説<br>[ターンに1回]自分の手札が自分のステージの〈座員〉の枚数と同じになるまで、自分のデッキを引く。ただし、引ける枚数は4枚まで。", //SKILL
		"[ホロパワー:-2]<br>成功体験-!!!<br>[ゲームに1回]自分のデッキの上から7枚を見る。その中から、[〈尾丸ポルカ〉とスタッフ]1枚ずつを公開し、公開した[〈尾丸ポルカ〉とスタッフ]を手札に加える。そして残ったカードをアーカイブする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-004", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-004_OSR.png", //SRC
		"猫又おかゆ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"青", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-1]<br>いっくよー<br>[ターンに1回]自分のセンターホロメンが〈猫又おかゆ〉なら使える:相手のホロメン1人に特殊ダメージ10を与える。", //SKILL
		"[ホロパワー:-3]<br>ウマウマ!<br>[ゲームに1回]相手のセンターホロメンとHPが減っているバックホロメン1人を交代できる。その後、自分のセンターホロメンが〈猫又おかゆ〉なら、自分のデッキを3枚引く。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-005", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-005_OSR.png", //SRC
		"癒月ちょこ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"紫", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-1]<br>ちょこまみれになっちゃえっ!<br>[ターンに1回]自分のデッキから、#食べ物を持つイベント1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SKILL
		"[ホロパワー:-2]<br>ちょこっとクッキング<br>[ゲームに1回]自分のアーカイブの#食べ物を持つイベント1~4枚を手札に戻す。その後、このターンの間、自分のステージの#料理を持つホロメン全員のアーツ+40。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-006", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-006_OSR.png", //SRC
		"ネリッサ・レイヴンクロフト", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"紫", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-1]<br>Liebesträume<br>[ターンに1回]このターンの間、自分の#歌を持つ[センターホロメンとコラボホロメン]のアーツ+10。", //SKILL
		"[ホロパワー:-4]<br>Shoot for the Moon<br>[ゲームに1回]このゲームの間、自分の〈ネリッサ・レイヴンクロフト〉全員のアーツに必要な無色-1。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-007_OSR.png", //SRC
		"不知火フレア", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"黄", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>キミの力になりたいから<br>[ターンに1回]自分のコラボポジションの[Debutホロメンか1stホロメンかSpotホロメン]と、バックホロメンの〈不知火フレア〉1人を交代させる。", //SKILL
		"[ホロパワー:-2]<br>みんなで盛り上がろう!<br>[ゲームに1回]自分のステージのエール1~5枚を自分の〈不知火フレア〉1人に付け替えられる。その後、このターンの間、自分のセンターホロメンのエール1枚につき、自分のステージのホロメン全員のアーツ+10。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-008", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-008_U.png", //SRC
		"白銀ノエル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #お酒", //TAG
		"U", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"白", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>まっするまっする<br>[コラボポジション限定]自分の#3期生を持つDebutホロメンがセンターポジションで受けるダメージ-20。", //KEYWORD
		"◇<br>楽しく!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-009", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-009_C.png", //SRC
		"白銀ノエル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #お酒", //TAG
		"C", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"白", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>夏深し<br>自分が後攻で最初のターンなら、自分のデッキから、1stホロメンの〈白銀ノエル〉1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>夏の思い出<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-010_U.png", //SRC
		"白銀ノエル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #お酒", //TAG
		"U", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"白", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>闘う団長<br>[コラボポジション限定]自分の#3期生を持つセンターホロメンがいる間、相手のホロメンのアーツは、自分のコラボホロメンしか対象にできない。ただし、特殊ダメージは除く。", //KEYWORD
		"◇◇<br>生きる力<br>20+<br>このターンに自分が〈牛丼〉を使っていたなら、このアーツ+30。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-011", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-011_R.png", //SRC
		"白銀ノエル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #お酒", //TAG
		"R", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"白", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>みんなが居てくれて<br>このターンの間、自分の#3期生を持つ[センターホロメンとコラボホロメン]のアーツ+10。", //KEYWORD
		"白◇<br>団長幸せだよ<br>40+<br>自分のステージの異なるカード名の#3期生を持つホロメン1人につき、このアーツ+10。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-012", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-012_RR.png", //SRC
		"白銀ノエル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #お酒", //TAG
		"RR", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"白", //COLOR
		"220", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇◇<br>騎士団の道<br>80+緑+50<br>このホロメンのHPが減っているなら、このアーツ+40。", //ART1
		"白◇◇<br>慈悲の一撃<br>130+緑+50<br>[センターポジション限定]自分の#3期生を持つコラボホロメンがいるなら、このアーツ+30。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-013", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-013_R.png", //SRC
		"ときのそら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"R", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"白", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>Ray of Jewelry<br>[センターポジション・コラボポジション限定]自分のステージの#0期生を持つホロメン全員のアーツ+30。", //KEYWORD
		"◇◇<br>7周年いえーい✩°｡⋆⸜(*╹꒳ ╹* )⸝<br>90赤+50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-014", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-014_C.png", //SRC
		"兎田ぺこら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ケモミミ", //TAG
		"C", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"白", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>かわいいぺこか?<br>20<br>サイコロを1回振れる:偶数なら、自分のデッキを1枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-015", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-015_U.png", //SRC
		"兎田ぺこら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ケモミミ", //TAG
		"U", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"白", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>にんじん…<br>30<br>自分のステージに#3期生を持つホロメンが3人以上いるなら、自分のエールデッキの上から1枚をこのホロメンに送る。", //ART1
		"◇<br>いらないぺこ?<br>30<br>自分の推しホロメンの色が白なら、自分のデッキを1枚引く。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-016", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-016_RR.png", //SRC
		"兎田ぺこら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ケモミミ", //TAG
		"RR", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"白", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>最強女神<br>このホロメンがアーツを使った時、そのアーツでサイコロを振って出た目の合計数が奇数なら、自分のデッキを1枚引く。偶数なら、自分のデッキを2枚引く。", //KEYWORD
		"◇◇◇◇<br>ウーサペコラを崇めるぺこ<br>120+赤+50<br>このホロメンに重なっているホロメン1枚につき、サイコロを1回振れる:出た目の合計数1につき、このアーツ+10。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-017", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-017_R.png", //SRC
		"姫森ルーナ", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #ベイビー", //TAG
		"R", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"白", //COLOR
		"240", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"白◇<br>レトロロマン<br>50<br>自分のアーカイブの〈ルーナイト〉1枚をこのホロメンに付けられる。", //ART1
		"白◇◇<br>ぱくぱく<br>80<br>[コラボポジション限定]自分のセンターホロメンに付いている〈ルーナイト〉1枚につき、このアーツに必要な無色-1。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP05-018", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-018_R.png", //SRC
		"ベスティア・ゼータ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"R", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"白", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"白<br>海に行こう!<br>60紫+50<br>自分のステージに#ID3期生を持つBuzzホロメンがいるなら、自分のデッキを1枚引く。", //ART1
		"白◇◇<br>Summer Vibes<br>140紫+50<br>このアーツで相手のホロメンをダウンさせた時、自分のデッキから、#ID3期生を持つ1stホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-019", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-019_U.png", //SRC
		"アイラニ・イオフィフティーン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #絵", //TAG
		"U", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"緑", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>イオフィとおでかけ<br>このホロメンのエール1枚をアーカイブできる:自分の#ID1期生を持つホロメン1人のHP30回復。", //KEYWORD
		"◇<br>君といる時間<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-020", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-020_C.png", //SRC
		"アイラニ・イオフィフティーン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #絵", //TAG
		"C", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"緑", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>過去・今・未来の私と君へ<br>自分が後攻で最初のターンなら、自分のエールデッキの上から1枚を自分の#ID1期生を持つホロメンに送る。", //KEYWORD
		"◇<br>君となら<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-021", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-021_U.png", //SRC
		"アイラニ・イオフィフティーン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #絵", //TAG
		"U", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"緑", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>Hello beb!<br>自分のアーカイブのエール1枚をこのホロメンに送れる。", //KEYWORD
		"◇<br>抹茶めっちゃ好き ( ´ڡ`* )<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-022", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-022_R.png", //SRC
		"アイラニ・イオフィフティーン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #絵", //TAG
		"R", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"緑", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>落日に染まる<br>自分のステージにエールが4枚以上あるなら、このターンの間、自分のステージの#ID1期生を持つホロメン1人のアーツ+20。", //KEYWORD
		"緑◇<br>Matahari Terbenam<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-023", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-023_RR.png", //SRC
		"アイラニ・イオフィフティーン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #絵", //TAG
		"RR", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"緑", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>宇宙人のお姫様<br>このホロメンが相手のホロメンをダウンさせた時、自分のアーカイブのエール1枚を自分の#ID1期生を持つホロメンに送れる。", //KEYWORD
		"緑◇◇<br>リレーションガーデン<br>130+白+50<br>[センターポジション限定]自分の推しホロメンが〈アイラニ・イオフィフティーン〉なら、自分のステージのエール3枚につき、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-024", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-024_R.png", //SRC
		"AZKi", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"R", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"緑", //COLOR
		"250", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"緑緑<br>あずきんちでゆっくりしよ<br>50<br>自分のステージに〈開拓者〉があるなら、自分のエールデッキの上から1枚を自分の〈AZKi〉に送る。", //ART1
		"緑緑◇◇<br>帰っちゃうの?<br>80+<br>自分の推しホロメンが〈AZKi〉なら、このホロメンのエール1枚につき、このアーツ+20。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-025", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-025_C.png", //SRC
		"アキ・ローゼンタール", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #ハーフエルフ #お酒", //TAG
		"C", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"緑", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>新たな旅を始めよう<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-026", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-026_U.png", //SRC
		"アキ・ローゼンタール", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #ハーフエルフ #お酒", //TAG
		"U", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"緑", //COLOR
		"180", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>トワイライトリゾート<br>自分のアーカイブの〈石の斧〉1枚を、自分の〈アキ・ローゼンタール〉に付けられる。", //KEYWORD
		"緑◇<br>暮れなずむひととき<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-027", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-027_RR.png", //SRC
		"アキ・ローゼンタール", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #ハーフエルフ #お酒", //TAG
		"RR", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"緑", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ゲーム? スポーティー? キャンプ?!<br>このホロメンに付いているツール1枚をアーカイブできる:自分のデッキから、[ホロメンかツール]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"緑◇◇<br>ワンフォーオール<br>130青+50<br>このアーツで相手のホロメンをダウンさせた時、自分のデッキを1枚引く。その後、自分の推しホロメンが〈アキ・ローゼンタール〉なら、自分のホロメン全員のHP20回復。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-028", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-028_R.png", //SRC
		"獅白ぼたん", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ケモミミ #シューター", //TAG
		"R", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"緑", //COLOR
		"250", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>ちょっと頑張りました<br>[センターポジション限定][ターンに1回]自分の推しホロメンの〈獅白ぼたん〉か自分のステージの〈獅白ぼたん〉が相手のホロメンに30以上の特殊ダメージを与えた時、自分のデッキを1枚引く。", //KEYWORD
		"緑◇<br>ここからが俺たちのスタートだ<br>40<br>自分の〈獅白ぼたん〉のエール1枚をアーカイブできる:相手のセンターホロメンに特殊ダメージ30を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP05-029", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-029_R.png", //SRC
		"儒烏風亭らでん", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #お酒", //TAG
		"R", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"緑", //COLOR
		"250", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"緑◇<br>誰かの為に生きてきたけど<br>50<br>自分の推しホロメンが〈儒烏風亭らでん〉なら、自分のデッキから、#きのこを持つイベント1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //ART1
		"緑◇◇<br>漸く自分の人生を生きてる<br>80+<br>自分のステージに#ReGLOSSを持つ2ndホロメンがいるなら、このアーツ+40。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP05-030", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-030_U.png", //SRC
		"尾丸ポルカ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ケモミミ", //TAG
		"U", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"赤", //COLOR
		"80", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>まばゆい日常を君と<br>このターンの間、自分のファンが付いているセンターホロメンのアーツ+10。", //KEYWORD
		"赤<br>うたたねの記念日<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-031", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-031_C.png", //SRC
		"尾丸ポルカ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ケモミミ", //TAG
		"C", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"赤", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>あゝ素晴らしきアイドル人生かな<br>30<br>自分が後攻で最初のターンなら、自分のデッキから、〈座員〉1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-032", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-032_U.png", //SRC
		"尾丸ポルカ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ケモミミ", //TAG
		"U", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"赤", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ポルカとのなんでもない休日<br>相手のコラボホロメンに特殊ダメージ20を与える。", //KEYWORD
		"◇◇<br>朝のポルカ ※若干のフィクション<br>50<br>自分の手札1枚をアーカイブできる:相手のセンターホロメンかコラボホロメンに特殊ダメージ10を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-033", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-033_R.png", //SRC
		"尾丸ポルカ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ケモミミ", //TAG
		"R", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"赤", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇◇<br>すごいね、桜!<br>40+<br>サイコロを1回振れる:出た目の数1につき、自分のデッキの上から1枚をアーカイブする。その後、自分のアーカイブが10枚以上あるなら、このアーツ+10。", //ART1
		"赤◇◇<br>来年も君と見に来たいな<br>70+<br>このホロメンに付いている〈座員〉1枚につき、このアーツ+10。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-034", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-034_RR.png", //SRC
		"尾丸ポルカ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ケモミミ", //TAG
		"RR", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"赤", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>おまたせ~!<br>[センターポジション限定]自分の手札を好きな枚数アーカイブできる:アーカイブしたカード1枚につき、自分のアーカイブの〈座員〉1枚を手札に戻す。", //KEYWORD
		"赤◇◇<br>Are you ready?<br>110+緑+50<br>自分の推しホロメンが〈尾丸ポルカ〉なら、自分のアーカイブのカード10枚につき、このアーツ+30。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-035", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-035_R.png", //SRC
		"さくらみこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #ベイビー", //TAG
		"R", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"赤", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>今のはちょっとね、練習で…<br>[センターポジション・コラボポジション限定]相手のターンで、自分の〈さくらみこ〉がダウンした時に使える:自分のデッキから、〈み俺恥〉1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"赤赤<br>あえんびえん<br>90黄+50<br>自分の手札2枚をアーカイブできる:相手のセンターホロメンかコラボホロメンに特殊ダメージ50を与える。自分のステージに〈35P〉があるなら、さらに、自分のデッキを1枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-036", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-036_C.png", //SRC
		"星街すいせい", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"C", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"赤", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>声出し最高!<br>20+<br>相手のバックホロメンのHPが減っているなら、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-037", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-037_RR.png", //SRC
		"星街すいせい", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"RR", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"赤", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>Non-Limit Boost<br>50紫+50<br>このホロメンに赤エールと青エールが付いているなら、自分のアーカイブのエール2枚をこのホロメンに送れる。どちらか1色しか付いていないなら、自分のアーカイブのエール1枚をこのホロメンに送れる。", //ART1
		"◇◇◇◇<br>Shout in Crisis<br>220紫+50<br>このホロメンのエールすべてをアーカイブする。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-038", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-038_R.png", //SRC
		"モココ・アビスガード", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ケモミミ", //TAG
		"R", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"赤", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>モココェ<br>[コラボポジション限定]自分のSP推しスキル「BAU BAU!」を使った時、このターンの間、このホロメンのアーツ+70。自分のステージに2ndホロメンがいるなら、さらに、このターンの間、このホロメンのアーツ+50。", //KEYWORD
		"◇<br>ノーーーーーーエ!<br>30<br>このアーツは、自分のセンターホロメンが〈フワワ・アビスガード〉なら、エール1枚を必要とせずに使える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-039", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-039_R.png", //SRC
		"一条莉々華", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #料理 #語学", //TAG
		"R", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"赤", //COLOR
		"230", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"赤◇<br>人生に手遅れとかないから<br>40<br>このターンに自分が〈限界飯〉を使っていたなら、相手のセンターホロメンとコラボホロメンに特殊ダメージ20を与える。", //ART1
		"赤◇◇<br>いつでも軌道修正できる<br>70+<br>このアーツの対象が相手の1st以上のコラボホロメンなら、このアーツ+70。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP05-040", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-040_U.png", //SRC
		"miComet", //NAME
		"ホロメン", //TYPE
		"#JP #0期生 #ベイビー #歌", //TYPE2
		"U", //TAG
		"", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"赤青", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ビジネスフレンド<br>自分のライフが3以下なら、自分のこのターンにBloomしたセンターホロメンの[〈さくらみこ〉か〈星街すいせい〉]を、自分の手札のホロメンを使ってもう1回Bloomできる。", //KEYWORD
		"◇◇◇<br>ビジネスパートナー<br>90<br>このホロメンのエール1枚を自分のバックホロメンに付け替えられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンは〈さくらみこ〉〈星街すいせい〉としても扱う", //EXTRA
		"" //BAN
		],
	[
		"hBP05-041", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-041_U.png", //SRC
		"猫又おかゆ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ", //TAG
		"U", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"青", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>ぐるぐる~<br>20<br>相手のセンターホロメンに特殊ダメージ10を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-042", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-042_C.png", //SRC
		"猫又おかゆ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ", //TAG
		"C", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"青", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>一緒に入ろ~!<br>自分が後攻で最初のターンなら、自分のデッキから、#ゲーマーズを持つ2ndホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>ずうっと一緒だよ<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-043", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-043_U.png", //SRC
		"猫又おかゆ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ", //TAG
		"U", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"青", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>僕でよくな~い?<br>[コラボポジション限定]自分の#ゲーマーズを持つセンターホロメンがいる間、相手のホロメンのアーツは、自分のコラボホロメンしか対象にできない。ただし、特殊ダメージは除く。", //KEYWORD
		"◇<br>まだまだ遊べるよね~?<br>30<br>このホロメンの青エール1枚をアーカイブできる:相手のセンターホロメンとバックホロメン1人に特殊ダメージ10を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-044", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-044_R.png", //SRC
		"猫又おかゆ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ", //TAG
		"R", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"青", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>お弁当タイム…?<br>相手のセンターホロメンとバックホロメン1人に特殊ダメージ10を与える。自分のブルームエフェクト「お弁当タイム…?」はターンに1回しか使えない。", //KEYWORD
		"青◇<br>ドンストップゲーミング!<br>40<br>相手のホロメン1人に特殊ダメージ10を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-045", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-045_RR.png", //SRC
		"猫又おかゆ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ", //TAG
		"RR", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"青", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>自分らしく居られる場所<br>[センターポジション限定]自分の推しホロメンの〈猫又おかゆ〉と自分のステージの〈猫又おかゆ〉全員が相手のセンターホロメンに与える特殊ダメージ", //KEYWORD
		"青青◇<br>僕のコト、大好きになってみない?<br>120白+50<br>相手のホロメン1人に特殊ダメージ20を与える。その後、自分のアーカイブのエール1枚を自分の#ゲーマーズを持つバックホロメンに送れる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-046", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-046_R.png", //SRC
		"雪花ラミィ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ハーフエルフ #お酒", //TAG
		"R", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"青", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ラミィちゃんしか~?<br>自分のデッキから、〈雪民〉1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"青◇<br>愛せな~い!<br>40<br>自分のステージに#5期生を持つ2ndホロメンがいるなら、相手のホロメン1人に特殊ダメージ20を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-047", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-047_C.png", //SRC
		"こぼ・かなえる", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"青", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>アットユアサービス!<br>20<br>相手のバックホロメン1人に特殊ダメージ10を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-048", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-048_U.png", //SRC
		"こぼ・かなえる", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"U", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"青", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>幼馴染のドキドキ膝枕<br>相手のバックホロメン2人に特殊ダメージ10を与える。", //KEYWORD
		"青◇<br>キミが元気になれるように<br>40<br>相手のバックホロメン2人に特殊ダメージ10を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-049", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-049_RR.png", //SRC
		"こぼ・かなえる", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"RR", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"青", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"青<br>雨跡をなぞる<br>60白+50<br>相手のバックホロメン全員のHPが合計80以上減っているなら、自分のアーカイブの青エール1枚を自分の〈こぼ・かなえる〉に送れる。", //ART1
		"青青◇◇<br>残響する雨音<br>120白+50<br>このホロメンのエール2枚をアーカイブできる:相手のバックホロメン全員に特殊ダメージ30を与える。ただし、ダウンしても相手のライフは減らない。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-050", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-050_R.png", //SRC
		"フワワ・アビスガード", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ケモミミ", //TAG
		"R", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"青", //COLOR
		"250", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>モゴジャ~~ン!!!<br>[センターポジション限定]自分の推しスキル「モコちゃん!」を使った時、自分のエールデッキの上から1枚を自分の#Adventを持つホロメンに送る。", //KEYWORD
		"青◇◇<br>キーボードクラッシャー<br>100+<br>このターンに自分の〈モココ・アビスガード〉がアーツを使っていたなら、このアーツ+40。このターンに自分の推しスキル「モコちゃん!」を使っていたなら、さらに、このアーツ+30。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP05-051", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-051_R.png", //SRC
		"火威青", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #絵 #お酒", //TAG
		"R", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"青", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>僕の目だけ見て<br>自分のデッキの上から3枚を見る。その中から、#お酒を持つホロメン1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //KEYWORD
		"◇<br>シャンパンシャンパン!<br>20<br>自分のステージに#お酒を持つホロメンが3人以上いるなら、自分のアーカイブのエール1枚を自分の#お酒を持つバックホロメンに送れる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-052", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-052_U.png", //SRC
		"癒月ちょこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #料理", //TAG
		"U", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"紫", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>秘密の保健室<br>自分のアーカイブにイベントがあるなら、相手のセンターホロメンに特殊ダメージ10を与える。", //KEYWORD
		"紫<br>膝枕とかどうですか?<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-053", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-053_C.png", //SRC
		"癒月ちょこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #料理", //TAG
		"C", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"紫", //COLOR
		"80", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>すうすう…<br>自分が後攻で最初のターンで、自分の推しホロメンが〈癒月ちょこ〉なら、自分のデッキを2枚引く。", //KEYWORD
		"◇<br>ぎゅーってして?<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-054", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-054_U.png", //SRC
		"癒月ちょこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #料理", //TAG
		"U", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"紫", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>ガァチィ?<br>30<br>このアーツは、このターンに自分が#食べ物を持つイベントカードを2枚以上使っていたなら、エール1枚を必要とせずに使える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-055", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-055_R.png", //SRC
		"癒月ちょこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #料理", //TAG
		"R", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"紫", //COLOR
		"180", //HP
		"1st", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>寝坊助悪魔<br>[センターポジション限定]相手のパフォーマンスステップが終了する時、このホロメンのHPが減っていないなら、自分のエールデッキの上から1枚を自分の〈癒月ちょこ〉に送れる。", //KEYWORD
		"紫<br>ｱﾞｱﾞｱﾞｱﾞｱﾞ<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-056", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-056_RR.png", //SRC
		"癒月ちょこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #料理", //TAG
		"RR", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"紫", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"紫◇<br>愛を込めて<br>90+青+50<br>このターンに自分が使っていた#食べ物を持つイベント1枚につき、このアーツ+20。ただし、数える枚数は2枚まで。", //ART1
		"紫◇◇<br>夜に寄り添う<br>150青+50<br>自分の手札2枚をアーカイブできる:自分のアーカイブの#料理を持つホロメン1枚を手札に戻す。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-057", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-057_U.png", //SRC
		"ネリッサ・レイヴンクロフト", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #歌 #トリ", //TAG
		"U", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"紫", //COLOR
		"80", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>Going out!<br>このターンの間、自分のステージの#歌を持つホロメン1人のアーツ+10。", //KEYWORD
		"◇<br>Cool Summer Nights<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-058", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-058_C.png", //SRC
		"ネリッサ・レイヴンクロフト", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #歌 #トリ", //TAG
		"C", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"紫", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>SUGOIDEKAI<br>自分が後攻で最初のターンで、自分の推しホロメンが〈ネリッサ・レイヴンクロフト〉なら、自分のデッキの上から1枚をホロパワーにする。", //KEYWORD
		"◇<br>Bye-ya, darlings!<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-059", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-059_U.png", //SRC
		"ネリッサ・レイヴンクロフト", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #歌 #トリ", //TAG
		"U", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"紫", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"紫<br>ワンアンドオンリー<br>30<br>自分の推しホロメンが〈ネリッサ・レイヴンクロフト〉なら、自分のデッキを1枚引く。", //ART1
		"紫◇<br>ツノに触らないで!<br>50", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-060", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-060_R.png", //SRC
		"ネリッサ・レイヴンクロフト", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #歌 #トリ", //TAG
		"R", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"紫", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>月の光<br>自分のデッキから、[〈ネリッサ・レイヴンクロフトの杖〉か〈Jailbird〉]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"紫◇<br>艶なる宴<br>40<br>自分の手札1枚をアーカイブできる:相手のセンターホロメンかコラボホロメンに特殊ダメージ20を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-061", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-061_RR.png", //SRC
		"ネリッサ・レイヴンクロフト", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #歌 #トリ", //TAG
		"RR", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"紫", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>DEO<br>このホロメンが相手のホロメンをダウンさせた時、自分のデッキを2枚引く。", //KEYWORD
		"紫◇◇<br>Unleashed Charm<br>120青+50<br>自分の手札1~3枚をアーカイブできる:このターンの間、アーカイブしたカード1枚につき、自分のステージの#歌を持つホロメン1人のアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-062", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-062_R.png", //SRC
		"常闇トワ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #歌 #シューター", //TAG
		"R", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"紫", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>友達がいっぱい増えたよ<br>自分のデッキから、#歌を持つBuzz以外の1stホロメン2枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"紫◇<br>ありがとうみんな<br>70緑+50<br>相手のセンターホロメンかコラボホロメンどちらかに、自分のステージの#歌を持つ1stホロメン1人につき、特殊ダメージ20を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-063", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-063_U.png", //SRC
		"不知火フレア", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ハーフエルフ", //TAG
		"U", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"黄", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>おうちでまったり<br>このホロメンのエール1枚をアーカイブできる:自分のデッキから、自分のステージのホロメン全員と異なるカード名のDebutホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>キミも一緒にゲームしない?<br>20", //ART1	
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-064", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-064_C.png", //SRC
		"不知火フレア", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ハーフエルフ", //TAG
		"C", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"黄", //COLOR
		"80", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>Canvas<br>自分が後攻で最初のターンなら、自分のデッキから、異なるカード名のDebutホロメン2枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>幸せの場所<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-065", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-065_U.png", //SRC
		"不知火フレア", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ハーフエルフ", //TAG
		"U", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"黄", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>幸運の石<br>[コラボポジション限定][ターンに1回]このホロメン以外の自分のホロメンが相手からダメージを受ける時、サイコロを1回振れる:奇数なら、そのホロメン1人が受けるダメージ-40。偶数なら、そのホロメン1人が受けるダメージ-20。", //KEYWORD
		"◇<br>それは嘘じゃん!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-066", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-066_R.png", //SRC
		"不知火フレア", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ハーフエルフ", //TAG
		"R", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"黄", //COLOR
		"180", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>冬の旅<br>[コラボポジション限定]自分の#3期生を持つセンターホロメンがアーツを使った時、自分の手札1枚をアーカイブできる:自分のデッキを1枚引く。", //KEYWORD
		"◇◇<br>氷姿雪魄<br>30+<br>自分のステージの異なるカード名の#3期生を持つホロメン1人につき、このアーツ+10。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-067", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-067_RR.png", //SRC
		"不知火フレア", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ハーフエルフ", //TAG
		"RR", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"黄", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>カラフルストリーム<br>このホロメンがアーツを使った時、このホロメンのエール2枚を自分のバックホロメン1人に送れる。その後、自分のアーカイブの、エールを送られたホロメンと同じカード名の1stホロメン1枚を手札に戻す。", //KEYWORD
		"黄黄◇<br>みんなに笑っててほしいから<br>120+青+50<br>サイコロを1回振れる:出た目の数が自分のライフ以上なら、このアーツ+60。出た目の数が自分のライフ以下なら、自分のデッキを1枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-068", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-068_C.png", //SRC
		"白上フブキ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #ゲーマーズ #ケモミミ #絵", //TAG
		"C", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"黄", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ゆるゆる休養日<br>このホロメンにマスコットが付いているなら、自分のデッキの上から1枚を見る。そのカードをデッキの上か下に戻す。", //KEYWORD
		"◇<br>おやつ食べてゲーム最高!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-069", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-069_U.png", //SRC
		"白上フブキ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #ゲーマーズ #ケモミミ #絵", //TAG
		"U", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"黄", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>とびきりの笑顔<br>[バックポジション限定]このホロメンは相手からダメージを受けない。", //KEYWORD
		"◇◇<br>満点じゃい!<br>40<br>自分のエールデッキの上から1枚をこのホロメンに送れる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-070", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-070_RR.png", //SRC
		"白上フブキ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #ゲーマーズ #ケモミミ #絵", //TAG
		"RR", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"黄", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇◇<br>フブキカフェにようこそ<br>60青+50<br>自分のアーカイブの#白上'sキャラクターを持つ[マスコットとファン]を好きな枚数選び、自分のホロメンに割り振って付けられる。", //ART1
		"◇◇◇◇<br>国王兼喫茶経営者<br>100+青+50<br>自分の[推しホロメンが〈白上フブキ〉か推しホロメンの色が黄]で、自分のステージに[ツールとマスコットとファン]が合計4枚以上あるなら、このアーツ+100。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-071", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-071_R.png", //SRC
		"戌神ころね", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ", //TAG
		"R", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"黄", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>戌神族<br>自分のデッキから、#ゲーマーズを持つBuzz以外の1stホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>YB-2<br>50+青+50<br>このターンの間、自分のステージの#ゲーマーズを持つホロメン1人のアーツ+30。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-072", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-072_R.png", //SRC
		"角巻わため", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #ケモミミ #歌", //TAG
		"R", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"黄", //COLOR
		"250", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"黄黄<br>君と色違いのリュック<br>50+<br>[センターポジション限定]このホロメンにエールが4枚以上付いているなら、このターンの間、このホロメンと自分のコラボホロメンのアーツ+50。", //ART1
		"黄黄◇<br>わためと海辺デート<br>80<br>自分の推しホロメンが〈角巻わため〉なら、自分のエールデッキの上から1枚を自分の〈角巻わため〉に送れる。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP05-073", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-073_R.png", //SRC
		"アユンダ・リス", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #ケモミミ #歌", //TAG
		"R", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"黄", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>BRRRR<br>自分のエールデッキの上から3枚を見る。その中から、エール1枚を公開し、自分の〈アユンダ・リス〉に送る。そして残ったエールを好きな順でエールデッキの下に戻す。その後、自分のデッキを1枚引く。", //KEYWORD
		"黄◇<br>IT's Time to RE4GE !!!!!<br>50+白+50<br>自分の推しホロメンが〈アユンダ・リス〉なら、自分の#ID1期生を持つホロメン全員のエール1枚につき、このアーツ+10。ただし、数える枚数は10枚まで。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-074", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-074_C.png", //SRC
		"フレンドリーパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキから、エクストラ「このホロメンはデッキに何枚でも入れられる」を持つDebutホロメン1~2枚を公開し、ステージに出す。そしてデッキをシャッフルする。Debutホロメンを2枚出したなら、さらに、自分の手札1枚をデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-075", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-075_C.png", //SRC
		"牛丼", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"#食べ物", //TAG
		"C", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のホロメン1人を選ぶ。このターンの間、選んだホロメンのバトンタッチに必要な無色-2。その後、選んだホロメンのHP20回復。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-076", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-076_U.png", //SRC
		"ちょこのビーフストロガノフ", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"#食べ物", //TAG
		"U", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このターンの間、自分のステージのホロメン1人のアーツ+10。その後、このターンの間、自分のステージの2ndホロメンの〈癒月ちょこ〉1人のアーツ+10。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-077", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-077_U.png", //SRC
		"バカタレサーカス", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、〈白上フブキ〉と〈不知火フレア〉と〈角巻わため〉と〈尾丸ポルカ〉を好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP05-078", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-078_U.png", //SRC
		"晩酌配信", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、#お酒を持つホロメンを好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP05-079", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-079_U.png", //SRC
		"み俺恥", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを2枚引く。その後、直前の相手のターンに自分のホロメンがダウンしていて、自分のライフが相手のライフより少ないなら、アーカイブのエール1枚を自分のホロメン1人に送る。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP05-080", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-080_U.png", //SRC
		"SorAZセレブレーション", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを2枚引く。その後、自分のデッキの上から5枚を見る。その中から、1stホロメン1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP05-081", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-081_U.png", //SRC
		"白銀ノエルのメイス", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このツールが付いているホロメンのアーツ+10。<br><br>◆1st以上の〈白銀ノエル〉に付いていたら能力追加<br>このツールが付いているホロメンにエールが3枚以上付いている間、このホロメンのアーツ+20。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-082", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-082_U.png", //SRC
		"アキ・ローゼンタールの斧", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札1枚か自分のステージの〈石の斧〉1枚をアーカイブしなければ使えない。<br><br>このツールが付いているホロメンのアーツ+10。<br><br>◆2nd以上の〈アキ・ローゼンタール〉に付いていたら能力追加<br>このツールが付いているホロメンのアーツ+40。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-083", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-083_U.png", //SRC
		"ネリッサ・レイヴンクロフトの杖", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このツールが付いているホロメンのアーツ+10。<br><br>◆2nd以上の〈ネリッサ・レイヴンクロフト〉に付いていたら能力追加<br>[センターポジション・コラボポジション限定][ターンに1回]このツールが付いているホロメンの能力で自分の手札をアーカイブした時、相手のセンターホロメンかコラボホロメンに特殊ダメージ20を与える。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-084", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-084_U.png", //SRC
		"角巻わためのハープ", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このツールが付いているホロメンのアーツ+10。<br><br>◆2nd以上の〈角巻わため〉に付いていたら能力追加<br>■自分のステージに〈わためいと〉がある間、このツールが付いているホロメンのアーツ+10。<br>■このツールが付いているホロメンがアーツを使った時、自分のアーカイブのエール1枚を自分の〈角巻わため〉に送れる。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-085", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-085_C.png", //SRC
		"みこだにぇー", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのHP+10。<br><br>◆〈さくらみこ〉に付いていたら能力追加<br>相手のターンで、このマスコットが付いているホロメンがダウンした時、相手は、自身の手札1枚をアーカイブする。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-086", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-086_C.png", //SRC
		"Cilus", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのHP+20。<br><br>◆〈こぼ・かなえる〉に付いていたら能力追加<br>[センターポジション限定][ターンに1回]相手のバックホロメンがダウンした時、自分のデッキを1枚引く。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-087", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-087_U.png", //SRC
		"Jailbird", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"相手のターンで、このファンが付いているホロメンがダウンした時、このホロメンのエール1枚を自分の他の#歌を持つホロメンに付け替えられる。<br><br>このファンは、自分の〈ネリッサ・レイヴンクロフト〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD03-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hSD03-002_02_C.png", //SRC
		"猫又おかゆ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ", //TAG
		"C", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"青", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>もぐもぐ~おかゆ~<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hSD04-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hSD04-002_02_C.png", //SRC
		"癒月ちょこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #料理", //TAG
		"C", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"紫", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>魔界の保健医<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hSD07-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hSD07-002_02_C.png", //SRC
		"不知火フレア", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ハーフエルフ", //TAG
		"C", //RARE
		"ブースターパック「エンチャントレガリア」", //PRODUCT
		"黄", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>こんぬいー!<br>20", //ART1
		"◇◇◇<br>不知火フレアだよ!<br>60", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hSD10-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD10/hSD10-001_OSR.png", //SRC
		"輪堂千速", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"スタートデッキ FLOW GLOW 推し 輪堂千速", //PRODUCT
		"緑", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>エンジン全開!レッツゴー!<br>[ターンに1回]このターンに自分のホロメンがBloomしていたなら、このターンの間、自分のステージの#FLOW GLOWを持つホロメン1人のアーツ+30。", //SKILL
		"[ホロパワー:-2]<br>向こう側の景色を見に行かない?<br>[ゲームに1回]自分のエールデッキの上から1枚を自分のホロメンに送る。その後、自分の#FLOW GLOWを持つホロメン1人を選ぶ。このターンの間、選んだホロメンのエール1枚につき、選んだホロメンのアーツ+20。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD10-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD10/hSD10-002_C.png", //SRC
		"輪堂千速", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"C", //RARE
		"スタートデッキ FLOW GLOW 推し 輪堂千速", //PRODUCT
		"緑", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>はじまりんど~~~!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hSD10-003", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD10/hSD10-003_C.png", //SRC
		"輪堂千速", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"C", //RARE
		"スタートデッキ FLOW GLOW 推し 輪堂千速", //PRODUCT
		"緑", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>エンジン全開 演じない自然体<br>30", //ART1
		"緑◇◇<br>全身全霊 越えてく限界<br>80", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD10-004", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD10/hSD10-004_U.png", //SRC
		"輪堂千速", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"U", //RARE
		"スタートデッキ FLOW GLOW 推し 輪堂千速", //PRODUCT
		"緑", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>300馬力だよ!<br>自分の推しホロメンが〈輪堂千速〉で、相手のステージに1stホロメンがいるなら、このターンにBloomしたこのホロメンは、自分の手札の2ndホロメンを使ってもう1回Bloomできる。", //KEYWORD
		"緑◇<br>パワフルな運転手だよ!<br>50<br>自分のステージに#FLOW GLOWを持つホロメンが3人以上いるなら、自分のエールデッキの上から1枚を自分のバックホロメンに送れる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD10-005", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD10/hSD10-005_U.png", //SRC
		"輪堂千速", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"U", //RARE
		"スタートデッキ FLOW GLOW 推し 輪堂千速", //PRODUCT
		"緑", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>FLOW GLOWのDJ兼運転手担当<br>自分のアーカイブの#FLOW GLOWを持つホロメン1~3枚を好きな順でデッキの下に戻せる。ホロメン3枚をデッキに戻したなら、自分のエールデッキの上から1枚を自分のホロメンに送れる。", //KEYWORD
		"緑行きます!!!!<br>20+<br>このターンに自分のホロメンがBloomしていたなら、このターンの間、自分のステージの〈輪堂千速〉1人のアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD10-006", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD10/hSD10-006_RR.png", //SRC
		"輪堂千速", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"RR", //RARE
		"スタートデッキ FLOW GLOW 推し 輪堂千速", //PRODUCT
		"緑", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"緑◇<br>鼓動の操縦者<br>80+白+50<br>このターンに自分のホロメンがBloomしていたなら、このアーツ+50。", //ART1
		"緑◇◇<br>アクセラビートブレイズ<br>140白+50<br>このアーツで相手のセンターホロメンをダウンさせた時、与えたダメージが残りHPをオーバーしていたなら、オーバーしたダメージ30につき、自分のエールデッキの上から1枚を自分のバックホロメン1人に送る。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD10-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD10/hSD10-007_C.png", //SRC
		"綺々羅々ヴィヴィ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"C", //RARE
		"スタートデッキ FLOW GLOW 推し 輪堂千速", //PRODUCT
		"紫", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>ん〜〜〜〜〜ッヴィヴィ〜!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hSD10-008", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD10/hSD10-008_C.png", //SRC
		"綺々羅々ヴィヴィ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"C", //RARE
		"スタートデッキ FLOW GLOW 推し 輪堂千速", //PRODUCT
		"紫", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>FLOW GLOWのメイク担当<br>相手の手札すべてを見る。その中にサポートカードがあるなら、自分のデッキを1枚引く。", //KEYWORD
		"◇<br>そこに愛はあるんや!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD10-009", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD10/hSD10-009_RR.png", //SRC
		"綺々羅々ヴィヴィ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"RR", //RARE
		"スタートデッキ FLOW GLOW 推し 輪堂千速", //PRODUCT
		"紫", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>美の求道者<br>自分のデッキの上から、相手の手札と同じ枚数を見る。その中から、カード1枚を手札に加える。そして残ったカードをデッキに戻してシャッフルする。", //KEYWORD
		"紫◇<br>ヴィジランスヴィーナス<br>80+青+50<br>相手の手札1枚につき、このアーツ+10。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-104", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-104_C.png", //SRC
		"ふつうのパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ FLOW GLOW 推し 輪堂千速", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキから、Debutホロメン1枚を公開し、ステージに出す。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-077", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-077_C.png", //SRC
		"レトロパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ FLOW GLOW 推し 輪堂千速", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のライフが3以下でなければ使えない。<br><br>自分のアーカイブのホロメン1枚を手札に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-016", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-016_C.png", //SRC
		"春先のどか", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ FLOW GLOW 推し 輪堂千速", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを3枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-017", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-017_C.png", //SRC
		"マネちゃん", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ FLOW GLOW 推し 輪堂千速", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに1枚以上なければ使えない。<br><br>自分の手札すべてをデッキに戻してシャッフルする。そして自分のデッキを5枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD10-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD10/hSD10-010_RR.png", //SRC
		"響咲リオナ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"RR", //RARE
		"スタートデッキ FLOW GLOW 推し 輪堂千速", //PRODUCT
		"◇", //COLOR
		"170", //HP
		"Spot", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>私の元においで~っ<br>自分の手札1枚をアーカイブできる:自分のデッキから、[コラボエフェクトと#FLOW GLOWを持つホロメン]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇◇<br>RIONA IN DA HOUSE~!<br>50+<br>自分のステージに#FLOW GLOWを持つ2nd以上のホロメンがいるなら、このアーツ+30。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはBloomできない", //EXTRA
		"" //BAN
		],
	[
		"hSD10-011", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD10/hSD10-011_U.png", //SRC
		"WHAT'S UP!!!!! KEEEEEP GROWING!!!!!", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"スタートデッキ FLOW GLOW 推し 輪堂千速", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のステージのホロメン全員が#FLOW GLOWを持つホロメンでなければ使えない。<br><br>自分のアーカイブのエール3枚を選び、自分のセンターホロメンとコラボホロメンに割り振って送る。ただし、ホロメン1人に送る枚数は2枚まで。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD10-012", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD10/hSD10-012_U.png", //SRC
		"FLOW GLOW", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"スタートデッキ FLOW GLOW 推し 輪堂千速", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、#FLOW GLOWを持つホロメンを好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD10-013", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD10/hSD10-013_C.png", //SRC
		"ふぐ太郎", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ FLOW GLOW 推し 輪堂千速", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このツールが付いている#FLOW GLOWを持つホロメンのアーツ+10。<br><br>◆#FLOW GLOWを持つホロメンに付いていたら能力追加<br>自分のエンドステップが開始する時、このターンにこのツールが付いているホロメンがアーツを使っていたなら使える:自分のデッキから、#FLOW GLOWを持つ[DebutホロメンかSpotホロメン]1枚を公開し、ステージに出す。そしてデッキをシャッフルする。その後、このツールをデッキの下に戻す。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hY02-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY02-001_C.png", //SRC
		"緑エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ FLOW GLOW 推し 輪堂千速", //PRODUCT
		"緑", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hY05-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY05-001_C.png", //SRC
		"紫エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"", //RARE
		"スタートデッキ FLOW GLOW 推し 輪堂千速", //PRODUCT
		"紫", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD11-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD11/hSD11-001_OSR.png", //SRC
		"虎金妃笑虎", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"スタートデッキ FLOW GLOW 推し 虎金妃笑虎", //PRODUCT
		"黄", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>虎視眈々<br>[ターンに1回]自分のアーカイブのエール1~2枚を自分のエールが付いていない#FLOW GLOWを持つホロメン1人に送る。", //SKILL
		"[ホロパワー:-2]<br>ニコたんの名を呼ぶがいいさ!<br>[ゲームに1回]自分の#FLOW GLOWを持つホロメンの能力でエールをアーカイブした時に使える:相手のセンターホロメンかコラボホロメンどちらかに、アーカイブしたエール1枚につき、特殊ダメージ30を与える。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD11-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD11/hSD11-002_C.png", //SRC
		"虎金妃笑虎", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"C", //RARE
		"スタートデッキ FLOW GLOW 推し 虎金妃笑虎", //PRODUCT
		"黄", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>ニコたんが~来たァー!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hSD11-003", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD11/hSD11-003_C_re.png", //SRC
		"虎金妃笑虎", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"C", //RARE
		"スタートデッキ FLOW GLOW 推し 虎金妃笑虎", //PRODUCT
		"黄", //COLOR
		"180", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇◇<br>にこと出会えたの何かのキセキ<br>50", //ART1
		"◇◇◇<br>期待せよ 牙で噛まれちゃうシゲキ<br>80", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD11-004", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD11/hSD11-004_U_re.png", //SRC
		"虎金妃笑虎", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"U", //RARE
		"スタートデッキ FLOW GLOW 推し 虎金妃笑虎", //PRODUCT
		"黄", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>人を笑顔にするためならば<br>自分のステージのエール2枚をアーカイブできる:自分のアーカイブの〈虎金妃笑虎〉1枚を手札に戻す。", //KEYWORD
		"黄◇<br>自分の人生すらも捧げられる<br>30<br>自分のエールデッキの上から1枚を自分の〈虎金妃笑虎〉に送れる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD11-005", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD11/hSD11-005_U.png", //SRC
		"虎金妃笑虎", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"U", //RARE
		"スタートデッキ FLOW GLOW 推し 虎金妃笑虎", //PRODUCT
		"黄", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>FLOW GLOWのお笑い担当<br>自分のアーカイブのエール1枚を自分の#FLOW GLOWを持つバックホロメンに送れる。", //KEYWORD
		"黄<br>百折不撓<br>30+<br>自分のステージにエールが5枚以上あるなら、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD11-006", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD11/hSD11-006_RR.png", //SRC
		"虎金妃笑虎", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"RR", //RARE
		"スタートデッキ FLOW GLOW 推し 虎金妃笑虎", //PRODUCT
		"黄", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>戯笑の使者<br>自分のパフォーマンスステップが開始する時、自分の手札の#FLOW GLOWを持つホロメン1枚をアーカイブできる:自分のアーカイブの黄エール1枚を自分の〈虎金妃笑虎〉に送る。", //KEYWORD
		"黄<br>虎嘯風生<br>40+赤+50<br>このホロメンのエールを好きな枚数アーカイブできる:アーカイブしたエール1枚につき、このアーツ+40。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD11-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD11/hSD11-007_C.png", //SRC
		"水宮枢", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"C", //RARE
		"スタートデッキ FLOW GLOW 推し 虎金妃笑虎", //PRODUCT
		"青", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>しゅぴしゅわー<br>20<br>相手のセンターポジションのホロメン1人は、次の相手のターンが終了するまでバトンタッチに必要な無色エール+1。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hSD11-008", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD11/hSD11-008_C.png", //SRC
		"水宮枢", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"C", //RARE
		"スタートデッキ FLOW GLOW 推し 虎金妃笑虎", //PRODUCT
		"青", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>FLOW GLOWのえらい宣伝担当<br>相手のセンターポジションのホロメン1人は、次の相手のターンが終了するまでバトンタッチに必要な無色エール+1。", //KEYWORD
		"◇<br>愛は時間ですよ<br>30<br>このアーツの対象が相手のバトンタッチに必要な無色が2つ以上のホロメンなら、自分のエールデッキの上から1枚を自分のバックホロメンに送る。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD11-009", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD11/hSD11-009_RR.png", //SRC
		"水宮枢", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"RR", //RARE
		"スタートデッキ FLOW GLOW 推し 虎金妃笑虎", //PRODUCT
		"青", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>感情の伝令者<br>相手のセンターポジションのホロメン1人は、次の相手のターンが終了するまでバトンタッチに必要な無色エール+3。", //KEYWORD
		"青◇<br>スゥイートオブセッション<br>100紫+50<br>このアーツの対象のホロメンに、そのホロメンのバトンタッチに必要な無色1つにつき、特殊ダメージ10を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-104", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-104_C.png", //SRC
		"ふつうのパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ FLOW GLOW 推し 虎金妃笑虎", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキから、Debutホロメン1枚を公開し、ステージに出す。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD01-016", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-016_C.png", //SRC
		"春先のどか", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ FLOW GLOW 推し 虎金妃笑虎", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを3枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-017", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-017_C.png", //SRC
		"マネちゃん", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ FLOW GLOW 推し 虎金妃笑虎", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに1枚以上なければ使えない。<br><br>自分の手札すべてをデッキに戻してシャッフルする。そして自分のデッキを5枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-019", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-019_C.png", //SRC
		"スゴイパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ FLOW GLOW 推し 虎金妃笑虎", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のエール1枚をアーカイブしなければ使えない。<br><br>自分のデッキから、Buzz以外の[1stホロメンか2ndホロメン]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD10-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD10/hSD10-010_RR.png", //SRC
		"響咲リオナ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"RR", //RARE
		"スタートデッキ FLOW GLOW 推し 虎金妃笑虎", //PRODUCT
		"◇", //COLOR
		"170", //HP
		"Spot", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>私の元においで~っ<br>自分の手札1枚をアーカイブできる:自分のデッキから、[コラボエフェクトと#FLOW GLOWを持つホロメン]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇◇<br>RIONA IN DA HOUSE~!<br>50+<br>自分のステージに#FLOW GLOWを持つ2nd以上のホロメンがいるなら、このアーツ+30。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはBloomできない", //EXTRA
		"" //BAN
		],
	[
		"hSD10-011", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD10/hSD10-011_U.png", //SRC
		"WHAT'S UP!!!!! KEEEEEP GROWING!!!!!", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"スタートデッキ FLOW GLOW 推し 虎金妃笑虎", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のステージのホロメン全員が#FLOW GLOWを持つホロメンでなければ使えない。<br><br>自分のアーカイブのエール3枚を選び、自分のセンターホロメンとコラボホロメンに割り振って送る。ただし、ホロメン1人に送る枚数は2枚まで。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD10-012", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD10/hSD10-012_U.png", //SRC
		"FLOW GLOW", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"スタートデッキ FLOW GLOW 推し 虎金妃笑虎", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、#FLOW GLOWを持つホロメンを好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD10-013", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD10/hSD10-013_C.png", //SRC
		"ふぐ太郎", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ FLOW GLOW 推し 虎金妃笑虎", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このツールが付いている#FLOW GLOWを持つホロメンのアーツ+10。<br><br>◆#FLOW GLOWを持つホロメンに付いていたら能力追加<br>自分のエンドステップが開始する時、このターンにこのツールが付いているホロメンがアーツを使っていたなら使える:自分のデッキから、#FLOW GLOWを持つ[DebutホロメンかSpotホロメン]1枚を公開し、ステージに出す。そしてデッキをシャッフルする。その後、このツールをデッキの下に戻す。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hY04-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY04-001_C.png", //SRC
		"青エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"", //RARE
		"スタートデッキ FLOW GLOW 推し 虎金妃笑虎", //PRODUCT
		"青", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hY06-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD07/hY06-001_C.png", //SRC
		"黄エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ FLOW GLOW 推し 虎金妃笑虎", //PRODUCT
		"黄", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-048", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP01-048_03_C.png", //SRC
		"風真いろは", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"緑", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>皆殿、風真いろはでござる~<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-072", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP01-072_02_C.png", //SRC
		"ハコス・ベールズ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #ケモミミ", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"赤", //COLOR
		"80", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>WAZZUP!!<br>20<br>このホロメンに赤エールが付いている時、サイコロを1回振れる:奇数の時、相手のコラボホロメンに特殊ダメージ20を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-088", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP01-088_02_C.png", //SRC
		"ムーナ・ホシノヴァ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #歌", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"青", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"青<br>ムーン ムーン ムーナだよ!<br>10<br>サイコロを1回振れる:偶数の時、相手のバックホロメン1人に特殊ダメージ20を与える(ダウンしても相手のライフは減らない)。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP02-054", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP02-054_02_C.png", //SRC
		"森カリオペ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #歌", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"紫", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>グリム・リーパーの第一弟子<br>30+<br>自分のアーカイブにホロメンがある時、このアーツ+10。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP03-009", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP03-009_02_C.png", //SRC
		"姫森ルーナ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #ベイビー", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"白", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>みんな~、おりゅ~?<br>10<br>自分の〈ルーナイト〉が付いているホロメンがいない時、自分のデッキから、〈ルーナイト〉1枚を公開し、自分のホロメンに付ける。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP03-057", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP03-057_02_C.png", //SRC
		"ロボ子さん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #シューター", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"紫", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>はろーぼー!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP03-061", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP03-061_02_C.png", //SRC
		"戌神ころね", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"黄", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>ぉぁよ~<br>20", //ART1
		"◇◇◇<br>ゆびゆび~<br>60", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP03-105", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-105_U.png", //SRC
		"ルーナイト", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"相手のターンで、このファンが付いているホロメンがダメージを受ける時、このファンをアーカイブできる:このファンが付いていたホロメンの受けるダメージ-30。<br><br>このファンは、自分の〈姫森ルーナ〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-110", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-110_U.png", //SRC
		"ろぼさー", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■このファンが付いているホロメンがアーツを使う時、このファンを紫エールとしても扱う。<br>■このファンが付いているホロメンのアーツ-10。<br><br>このファンは、自分の〈ロボ子さん〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-016", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP04-016_02_C.png", //SRC
		"ラオーラ・パンテーラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #ケモミミ #絵", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"白", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>チアオーラ<br>10<br>自分のステージのホロメンが5人以下の時、自分のデッキから、#Justiceを持つSpotホロメン1枚を公開し、ステージに出せる。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hSD02-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hSD02-002_02_C.png", //SRC
		"百鬼あやめ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #シューター", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"赤", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"赤<br>こんなきり~<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hSD02-014", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD02/hSD02-014_C.png", //SRC
		"ぽよ余", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"#白上'sキャラクター", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのHP+20。<br><br>◆〈百鬼あやめ〉に付いていたら能力追加<br>このマスコットが付いているホロメンがBloomした時、自分のデッキを1枚引く。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-001_OSR.png", //SRC
		"ラオーラ・パンテーラ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"白", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>BIG CAT means…<br>[ターンに1回]自分のセンターホロメンが〈ラオーラ・パンテーラ〉なら、自分のデッキから、自分のコラボホロメンと同じカード名のホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SKILL
		"[ホロパワー:-1]<br>BIG TROUBLE!!<br>[ゲームに1回]このゲームの間、自分の〈ラオーラ・パンテーラ〉全員は、リセットステップでお休みしない。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-002_OSR.png", //SRC
		"響咲リオナ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"白", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>やりたいように、私は私らしく<br>[ターンに1回]自分のデッキの上から2枚をアーカイブする。その後、このターンの間、自分の#FLOW GLOWを持つ[センターホロメンとコラボホロメン]のアーツ+20。", //SKILL
		"[ホロパワー:-1]<br>生き抜いていくんです!<br>[ゲームに1回]自分のデッキの枚数が5枚以下で、自分の#FLOW GLOWを持つホロメンが相手のセンターホロメンをダウンさせた時に使える:相手のライフ-1。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-003", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-003_OSR.png", //SRC
		"風真いろは", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"緑", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>迷ったらまず実行!<br>[ターンに1回]自分のエールデッキの上から1枚を自分の[BuzzホロメンかBuzzホロメンからBloomしている〈風真いろは〉]に送る。", //SKILL
		"[ホロパワー:-2]<br>アルティメットつよつよござる<br>[ゲームに1回]このターンの間、自分のステージのエール1枚につき、自分のステージの〈風真いろは〉全員のアーツ+10。その後、自分のステージにBuzzホロメンがいるなら、自分のデッキを3枚引く。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-004", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-004_OSR.png", //SRC
		"百鬼あやめ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"赤", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>鬼閻魔<br>[ターンに1回]自分のエールデッキの上から1~2枚をアーカイブする:アーカイブしたエール1枚につき、自分のデッキを1枚引く。", //SKILL
		"[ホロパワー:-2]<br>二刀一閃! 鬼神斬り<br>[ゲームに1回]相手のセンターホロメンかコラボホロメンどちらかに、自分のアーカイブの赤エール1枚につき、特殊ダメージ20を与える。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-005", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-005_OSR.png", //SRC
		"ハコス・ベールズ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"赤", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-1]<br>混沌の化身<br>[ターンに1回]このゲーム中に、自分のSP推しスキルを使っていたなら、サイコロを1回振る。自分の手札が出た目の数と同じになるまで、自分のデッキを引く。", //SKILL
		"[ホロパワー:-2]<br>🎲ƎNOZ N∩Ⅎ ƎH⊥ O⊥ ƎWOϽ˥ƎM🎲<br>[ゲームに1回]サイコロを1回振る。出た目の数1につき、自分の手札1枚をアーカイブする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-006", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-006_OSR.png", //SRC
		"ムーナ・ホシノヴァ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"青", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-1]<br>満月の輝き<br>[ターンに1回]相手のホロメン1人に特殊ダメージを与えた時に使える:相手のセンターホロメンとコラボホロメンに特殊ダメージ20を与える。", //SKILL
		"[ホロパワー:-2]<br>双月の斉唱<br>[ゲームに1回]お互いのステージのエールが合計6枚以上あるなら、自分のエールデッキから、エール1~3枚を公開し、自分の#ID1期生を持つホロメンに割り振って送る。そしてエールデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-007_OSR.png", //SRC
		"ロボ子さん", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"紫", //COLOR
		"6", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>PONじゃないもん!!<br>[ターンに1回]相手のターンで、自分の〈ロボ子さん〉がダウンした時に使える:自分のデッキの上から2枚をアーカイブする。その後、自分のアーカイブの〈ロボ子さん〉1枚を手札に戻す。", //SKILL
		"[ホロパワー:-1]<br>ボクの『高性能っぷり』を堪能してよね♡<br>[ゲームに1回]自分のデッキを2枚引いた後、手札2枚をアーカイブする。その後、自分のアーカイブの〈ろぼさー〉を好きな枚数選び、自分の〈ロボ子さん〉に割り振って付けられる。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-008", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-008_OSR.png", //SRC
		"夏色まつり", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"黄", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>おまつりわっしょーい!!!<br>[ターンに1回]サイコロを1回振る。出た目の数が自分のライフ以上なら、自分のデッキから、カード1枚を手札に加える。そしてデッキをシャッフルする。出た目の数が自分のライフ以下なら、自分のデッキの上から1枚をホロパワーにする。", //SKILL
		"[ホロパワー:-1]<br>絶対勝ちたい!!!!!!!<br>[ゲームに1回]自分のセンターホロメンが〈夏色まつり〉なら、このターンの間、自分が使えるLIMITEDのサポートカードの枚数は2枚になる。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-009", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-009_C.png", //SRC
		"ラオーラ・パンテーラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #ケモミミ #絵", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"白", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>BIG PINK CAT<br>[センターポジション限定]自分のコラボホロメンが受けるダメージ-10。", //KEYWORD
		"◇<br>I see you!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-010_U.png", //SRC
		"ラオーラ・パンテーラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #ケモミミ #絵", //TAG
		"U", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"白", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>夢みたいな最高のチーム<br>自分が後攻で最初のターンなら、自分のデッキから、[DebutホロメンかSpotホロメン]1枚を公開し、ステージに出す。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>みんな素晴らしい友達だよ!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-011", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-011_C.png", //SRC
		"ラオーラ・パンテーラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #ケモミミ #絵", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"白", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>RAORAO<br>自分のデッキから、#Justiceを持つ[Debutホロメンか1stホロメン]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>Mamma mia<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-012", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-012_U.png", //SRC
		"ラオーラ・パンテーラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #ケモミミ #絵", //TAG
		"U", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"白", //COLOR
		"180", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"白<br>The REAL Queen is Here!<br>30", //ART1
		"白◇◇<br>LA FINE<br>70<br>自分のデッキを2枚引く。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-013", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-013_R.png", //SRC
		"ラオーラ・パンテーラ", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #ケモミミ #絵", //TAG
		"R", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"白", //COLOR
		"250", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>CATCH ALL CHATTINI AROUND THE WORLD!!!<br>自分のデッキから、〈Chattino〉1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"白<br>一緒に世界を征服しよう!<br>30<br>[センターポジション限定]このターンの間、自分の#絵を持つコラボホロメンのアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP06-014", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-014_RR.png", //SRC
		"ラオーラ・パンテーラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #ケモミミ #絵", //TAG
		"RR", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"白", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>夢紡ぎのアトリエ<br>このホロメンがアーツを使った時、自分のホロパワーを見る。その中から1枚を公開し、手札に加える。手札に加えたなら、自分の手札1枚をホロパワーにする。そしてホロパワーをシャッフルする。", //KEYWORD
		"白◇<br>色彩のリナシメント<br>100紫+50<br>[センターポジション限定]このターンの間、自分の#絵を持つコラボホロメンのアーツ+50し、そのホロメンのアーツに必要な無色-1。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-015", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-015_C.png", //SRC
		"響咲リオナ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"白", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>おかえりおな~<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP06-016", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-016_U.png", //SRC
		"響咲リオナ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"U", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"白", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>一緒に共闘しよ<br>自分が後攻で最初のターンなら、自分のデッキから、[コラボエフェクトと#FLOW GLOWを持つホロメン]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>おつりおなああああ!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-017", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-017_C.png", //SRC
		"響咲リオナ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"白", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>夢はアリーナでするライブ<br>40", //ART1
		"白◇<br>タイフーン起こすこのホロライブ<br>60", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-018", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-018_U.png", //SRC
		"響咲リオナ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"U", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"白", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>FLOW GLOWのリーダー<br>このターンの間、自分のステージの#FLOW GLOWを持つホロメン1人のアーツ+20。", //KEYWORD
		"◇<br>Brr! Brr!<br>30<br>自分のデッキの上から1枚をアーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-019", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-019_R.png", //SRC
		"響咲リオナ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"R", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"白", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ストイック負けず嫌い王<br>自分の推しホロメンが〈響咲リオナ〉なら、自分のデッキの上から1枚をアーカイブできる:自分のデッキを1枚引く。", //KEYWORD
		"白<br>意外と熱血タイプ?<br>40<br>自分のデッキの上から1枚をアーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-020", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-020_RR.png", //SRC
		"響咲リオナ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"RR", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"白", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>意志の指揮者<br>相手のターンで、このホロメンがダウンした時、自分のデッキの上から2枚をアーカイブできる。アーカイブしたなら、自分のステージの異なるカード名の#FLOW GLOWを持つホロメン1人につき、自分のデッキを1枚引く。", //KEYWORD
		"白◇◇<br>レゾナンスロア<br>150+赤+50<br>自分のデッキの上から1~3枚をアーカイブする。アーカイブしたカード1枚につき、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-021", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-021_R.png", //SRC
		"博衣こより", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #ケモミミ", //TAG
		"R", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"白", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>君に届けっ<br>このターンの間、自分のステージの#秘密結社holoXを持つホロメン1人のアーツ+30。このホロメンに#こよラボを持つサポートカードが付いているなら、かわりに、そのホロメンのアーツ+50。", //KEYWORD
		"白◇<br>青春の1ページ<br>90+赤+50<br>自分のアーカイブの#こよラボを持つサポートカード1枚をデッキの下に戻せる:このアーツ+40。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-022", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-022_C.png", //SRC
		"風真いろは", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"緑", //COLOR
		"140", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>手作りのお守り<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-023", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-023_U.png", //SRC
		"風真いろは", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX", //TAG
		"U", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"緑", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ホップすてっぷジャンプ!<br>自分が後攻で最初のターンなら、自分のデッキから、Buzzホロメンの〈風真いろは〉1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>GOZAGOZA536<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-024", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-024_C.png", //SRC
		"風真いろは", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"緑", //COLOR
		"200", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"緑◇◇<br>まじかる☆ござるの元気の出る魔法<br>80", //ART1		
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-025", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-025_U.png", //SRC
		"風真いろは", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX", //TAG
		"U", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"緑", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>のんびり過ごす記念日<br>[センターポジション・コラボポジション限定]自分のステージのこのホロメン以外の#秘密結社holoXを持つホロメン全員のアーツ+20。", //KEYWORD
		"◇◇<br>ツンツンツン…<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-026", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-026_R.png", //SRC
		"風真いろは", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX", //TAG
		"R", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"緑", //COLOR
		"250", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>元気をお届け!<br>[センターポジション限定]自分のホロメンがコラボした時、自分の手札が5枚以上なら、自分のエールデッキの上から1枚を自分のコラボホロメンに送れる。", //KEYWORD
		"緑緑<br>喜んでもらえたらいいな<br>60", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP06-027", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-027_RR.png", //SRC
		"風真いろは", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX", //TAG
		"RR", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"緑", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>伝えたい想い<br>このホロメンが相手のセンターホロメンをダウンさせた時、自分のこのターンにBloomした〈風真いろは〉1人を、自分の手札のホロメンを使って、もう1回Bloomできる。", //KEYWORD
		"緑◇◇<br>一緒にすてっぷ<br>160+白+50<br>自分の推しホロメンが〈風真いろは〉で、自分のコラボホロメンがいるなら、このアーツ+40。さらに、このホロメンがBuzzホロメンからBloomしているなら、このアーツダメージは軽減されない。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-028", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-028_C.png", //SRC
		"姫森ルーナ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #ベイビー", //TAG
		"", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"緑", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>んなあああああい<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-029", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-029_U.png", //SRC
		"姫森ルーナ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #ベイビー", //TAG
		"U", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"緑", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>祝祭<br>30<br>自分のファンが付いているホロメンがいるなら、自分のエールデッキの上から1枚をこのホロメンに送れる。", //ART1
		"◇◇◇<br>ロイヤル・フラワーブーケ<br>80", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-030", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-030_R.png", //SRC
		"姫森ルーナ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #ベイビー", //TAG
		"R", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"緑", //COLOR
		"180", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>みんなへ感謝の気持ち<br>[コラボポジション限定]相手のターンで、自分のセンターホロメンに付いている〈ルーナイト〉をアーカイブする時、アーカイブするかわりに、自分のバックホロメンの〈姫森ルーナ〉に付け替えられる。", //KEYWORD
		"◇<br>届けたいのら!<br>20<br>自分のアーカイブの〈ルーナイト〉1枚を自分の〈姫森ルーナ〉に付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-031", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-031_RR.png", //SRC
		"姫森ルーナ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #ベイビー", //TAG
		"RR", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"緑", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>んなっしょい!<br>自分の推しホロメンが〈姫森ルーナ〉なら、自分のステージの〈ルーナイト〉1~2枚をアーカイブできる:アーカイブしたカード1枚につき、自分のエールデッキの上から1枚を自分の〈姫森ルーナ〉1人に送る。", //KEYWORD
		"◇◇◇◇<br>ずっと一緒なのらね<br>160+青+50<br>このホロメンに〈ルーナイト〉が2枚以上付いているなら、このアーツ+50。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-032", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-032_R.png", //SRC
		"セシリア・イマーグリーン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #語学", //TAG
		"R", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"緑", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>FOR! JUSTICE!<br>自分のエールデッキの上から1枚をこのホロメン以外の自分の#Justiceを持つホロメンに送る。", //KEYWORD
		"◇<br>春の思い出<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-033", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-033_R.png", //SRC
		"儒烏風亭らでん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #お酒", //TAG
		"R", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"緑", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>濡羽色のほころび<br>このターンに自分が#きのこを持つイベントを使っていたなら、自分のデッキを2枚引く。自分のブルームエフェクト「濡羽色のほころび」はターンに1回しか使えない。", //KEYWORD
		"緑<br>茸 (くさびら)<br>40<br>自分のアーカイブのエール1枚を自分の#ReGLOSSを持つホロメンに送れる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-034", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-034_C.png", //SRC
		"百鬼あやめ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #シューター", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"赤", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>夏の海でドキドキデート<br>10+<br>自分の手札1枚をアーカイブできる:このターンの間、自分のセンターホロメンの〈百鬼あやめ〉のアーツ+30。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-035", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-035_U.png", //SRC
		"百鬼あやめ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #シューター", //TAG
		"U", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"赤", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>かわ余<br>自分が後攻で最初のターンなら、自分のデッキから、[ツールかマスコットかファン]1枚を公開し、自分の〈百鬼あやめ〉に付ける。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>…二度寝する(:3_ヽ)_<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-036", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-036_C.png", //SRC
		"百鬼あやめ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #シューター", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"赤", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>まったり夜桜温泉デート<br>自分のデッキから、[〈阿修羅&羅刹〉か〈鬼神刀「阿修羅」〉か〈ぽよ余〉]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>お風呂上がりの幸せな時間<br>30<br>自分のエールデッキの上から1枚をアーカイブできる:自分のデッキを1枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-037", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-037_U.png", //SRC
		"百鬼あやめ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #シューター", //TAG
		"U", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"赤", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>お参りデート<br>自分のアーカイブの赤エール2枚を好きな順でエールデッキの下に戻せる。", //KEYWORD
		"赤赤<br>ずっと元気でいられますように…<br>50<br>自分のエールデッキの上から1枚をアーカイブできる:相手のセンターホロメンかコラボホロメンに特殊ダメージ30を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-038", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-038_R.png", //SRC
		"百鬼あやめ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #シューター", //TAG
		"R", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"赤", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>たまに増える余<br>自分のエールデッキの上から1枚をアーカイブできる:自分のアーカイブの〈百鬼あやめ〉1枚を手札に戻す。", //KEYWORD
		"赤<br>では参る!<br>30<br>自分のエールデッキの上から1枚をアーカイブできる:相手のセンターホロメンかコラボホロメンに特殊ダメージ20を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-039", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-039_RR.png", //SRC
		"百鬼あやめ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #シューター", //TAG
		"RR", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"赤", //COLOR
		"160", //HP
		"2nd", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>余、なんも聞いとらんかった。<br>[センターポジション限定]自分のコラボホロメンがいて、相手のコラボホロメンがいないなら、自分のホロメン全員は相手からアーツダメージを受けない。", //KEYWORD
		"赤赤<br>百鬼乱舞 -朧月-<br>80+緑+50<br>自分の推しホロメンが〈百鬼あやめ〉なら、自分のエールデッキの上から1~3枚をアーカイブできる:アーカイブしたエール1枚につき、このアーツ+40。このアーツは、自分のライフが2以下でなければコラボポジションでは使えない。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-040", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-040_C.png", //SRC
		"ハコス・ベールズ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #ケモミミ", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"赤", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>You can do it!<br>30<br>サイコロを1回振る。奇数なら、相手のセンターホロメンとコラボホロメンに特殊ダメージ10を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-041", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-041_U.png", //SRC
		"ハコス・ベールズ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #ケモミミ", //TAG
		"U", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"赤", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>GYM RAT<br>自分が後攻で最初のターンなら、自分のデッキを3枚引いた後、手札2枚をアーカイブする。", //KEYWORD
		"◇<br>Brat Wellness<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-042", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-042_C.png", //SRC
		"ハコス・ベールズ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #ケモミミ", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"赤", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>Strawberry Princess<br>自分の手札1枚をアーカイブする。その後、自分のデッキを1枚引く。", //KEYWORD
		"赤<br>イチゴで彩る誕生日<br>40+<br>自分の手札2枚をアーカイブできる:このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-043", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-043_U.png", //SRC
		"ハコス・ベールズ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #ケモミミ", //TAG
		"U", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"赤", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>Once a Peasant,<br>自分の手札の#Promiseを持つホロメン1枚をアーカイブできる:相手のセンターホロメンかコラボホロメンに特殊ダメージ30を与える。", //KEYWORD
		"赤<br>ALWAYS A PEASANT.<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-044", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-044_R.png", //SRC
		"ハコス・ベールズ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #ケモミミ", //TAG
		"R", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"赤", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"赤<br>ホイールオブフォーチュン<br>30+<br>このゲーム中に、自分のSP推しスキル「🎲ƎNOZ N∩Ⅎ ƎH⊥ O⊥ ƎWOϽ˥ƎM🎲」を使っていたなら、サイコロを1回振る。出た目の数1につき、このアーツ+10。", //ART1
		"赤赤<br>ありがチュー!<br>70", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-045", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-045_RR.png", //SRC
		"ハコス・ベールズ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #ケモミミ", //TAG
		"RR", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"赤", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇◇<br>カオスリローデッド<br>70+紫+50<br>自分のアーカイブのホロメン1~5枚を好きな順でデッキの下に戻す。戻したホロメン1枚につき、このアーツ+10。", //ART1
		"赤◇◇<br>💥¡¡SSꓵHƆSꓶƎԀԀOꓷ💥<br>100紫+50<br>このゲーム中に、自分のSP推しスキル「🎲ƎNOZ N∩Ⅎ ƎH⊥ O⊥ ƎWOϽ˥ƎM🎲」を使っていたなら、相手のセンターホロメンかコラボホロメンに特殊ダメージ100を与える。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-046", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-046_R.png", //SRC
		"鷹嶺ルイ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #トリ #お酒", //TAG
		"R", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"赤", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>間違っているぞ!<br>このゲーム中に、自分のSP推しスキル「ホークアイ」を使っていたなら、このホロメンのアーツ+20。", //KEYWORD
		"赤◇◇<br>永久不滅の絆<br>120紫+50<br>自分の推しホロメンが〈鷹嶺ルイ〉なら、自分の手札2枚をアーカイブできる:相手のセンターホロメンかコラボホロメンに特殊ダメージ50を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-047", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-047_R.png", //SRC
		"一条莉々華", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #料理 #語学", //TAG
		"R", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"赤", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>家にあるもの限界飯<br>自分の推しホロメンが〈一条莉々華〉で、自分のアーカイブに〈限界飯〉が2枚以上あるなら、自分のデッキを2枚引く。", //KEYWORD
		"赤<br>ガチでなんもない。タスケテ。<br>70紫+50<br>[コラボポジション限定]相手のコラボホロメンに特殊ダメージ50を与える。相手のコラボホロメンがいないなら、かわりに、相手のセンターホロメンに特殊ダメージ50を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-048", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-048_C.png", //SRC
		"ムーナ・ホシノヴァ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #歌", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"青", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>ムーンペース<br>20<br>このホロメンに青以外のエールが付いているなら、相手のバックホロメン1人に特殊ダメージ10を与える。ただし、ダウンしても相手のライフは減らない。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-049", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-049_U.png", //SRC
		"ムーナ・ホシノヴァ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #歌", //TAG
		"U", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"青", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>青い琥珀<br>自分が後攻で最初のターンなら、自分のエールデッキから、青エール1枚を公開し、自分の〈ムーナ・ホシノヴァ〉に送る。そしてエールデッキをシャッフルする。", //KEYWORD
		"◇<br>星々の踊り<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-050", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-050_C.png", //SRC
		"ムーナ・ホシノヴァ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #歌", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"青", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>2 Sides of The Moon<br>20<br>相手のバックホロメン1人に特殊ダメージ10を与える。", //ART1
		"◇◇◇<br>Lunar Duality<br>80", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-051", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-051_U.png", //SRC
		"ムーナ・ホシノヴァ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #歌", //TAG
		"U", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"青", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>スプリングパーティー<br>30", //ART1
		"青◇<br>親愛の情<br>50<br>自分の推しホロメンが〈ムーナ・ホシノヴァ〉なら、このホロメンのエール1枚をアーカイブできる:自分のデッキを1枚引く。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-052", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-052_R.png", //SRC
		"ムーナ・ホシノヴァ", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #歌", //TAG
		"R", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"青", //COLOR
		"240", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>新月<br>このホロメンが相手のホロメンにアーツダメージを与えた時に使える:その相手のホロメンに、そのホロメンが受けているダメージと同じ数値の特殊ダメージを与える。", //KEYWORD
		"青◇<br>下弦の月<br>20+<br>自分の推しホロメンが〈ムーナ・ホシノヴァ〉で、このホロメンにエールが4枚以上付いているなら、このアーツ+60。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP06-053", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-053_RR.png", //SRC
		"ムーナ・ホシノヴァ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #歌", //TAG
		"RR", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"青", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>星の運命<br>相手のセンターホロメンかコラボホロメンを選ぶ。選んだホロメンに、選んだホロメンが受けているダメージと同じ数値の特殊ダメージを与える。", //KEYWORD
		"青◇<br>Tidal Eclipse<br>90白+50<br>このホロメンにエールが4枚以上付いているなら、相手のセンターホロメンかコラボホロメンに特殊ダメージ90を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-054", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-054_R.png", //SRC
		"雪花ラミィ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ハーフエルフ #お酒", //TAG
		"R", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"青", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>有言実行!!<br>このホロメンに〈雪民〉が付いているなら、相手のセンターホロメンに特殊ダメージ20を与える。その後、自分のデッキを1枚引く。このホロメンに〈雪民〉が3枚以上付いているなら、かわりに、自分のデッキを2枚引く。", //KEYWORD
		"青青◇<br>暖かい誕生日とその先へ<br>140+白+50<br>このホロメンに付いている〈雪民〉1枚につき、このアーツ+10。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-055", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-055_R.png", //SRC
		"沙花叉クロヱ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #海", //TAG
		"R", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"青", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ワンワーーン!!!<br>自分の推しホロメンが〈紫咲シオン〉なら、相手のアーカイブのエール3枚を相手のセンターホロメンに送る。その後、自分のアーカイブのエール1枚を自分の〈紫咲シオン〉に送れる。", //KEYWORD
		"青紫<br>二人で紡いだ魔法<br>100+赤+50<br>自分のデッキの上から4枚を公開する。公開したホロメン1枚につき、このアーツ+20。そして公開したカードをアーカイブする。その中にイベントがあるなら、自分のデッキを2枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-056", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-056_R.png", //SRC
		"沙花叉クロヱ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #海", //TAG
		"R", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"青", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>ギャル叉と登校<br>このゲーム中に、自分のSP推しスキル「人生リセットボタン」を使っていたなら、このホロメンのアーツ「沙花叉と青春しよ?」に必要な無色-1。", //KEYWORD
		"青青◇◇<br>沙花叉と青春しよ?<br>120+紫+50<br>自分のデッキの上から6枚を公開する。公開したホロメン1枚につき、このアーツ+20。そして公開したカードをアーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-057", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-057_C.png", //SRC
		"森カリオペ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #歌", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"青", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>Mori's Underground Live<br>20<br>自分のデッキを1枚引いた後、手札1枚をアーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-058", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-058_U.png", //SRC
		"森カリオペ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #歌", //TAG
		"U", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"青", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>Yes, Chef.<br>自分のデッキを3枚引いた後、手札2枚をアーカイブする。", //KEYWORD
		"◇<br>a chef’s journey’s end.<br>30<br>このホロメンに紫エールが付いているなら、自分のデッキを1枚引く。その後、自分のデッキの上から2枚をアーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-059", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-059_R.png", //SRC
		"森カリオペ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #歌", //TAG
		"R", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"青", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>お泊りパーリナイ!<br>自分のステージに#ENを持つホロメンが3人以上いるなら、自分のエールデッキから、[青エールか紫エール]1枚を公開し、自分のホロメンに送る。そしてエールデッキをシャッフルする。", //KEYWORD
		"◇◇◇<br>まどろみの中で<br>80", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-060", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-060_RR.png", //SRC
		"森カリオペ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #歌", //TAG
		"RR", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"青", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>Bull's-eye!!!!<br>60赤+50<br>自分の推しホロメンが〈森カリオペ〉なら、自分のデッキの上から2枚をアーカイブできる。アーカイブしたなら、自分のエールデッキの上から1枚を自分のホロメンに送る。", //ART1
		"◇◇◇◇<br>Memento Mori.<br>200+赤+50<br>このターンの間、自分のステージの#Mythを持つホロメン1人のアーツ+20。その後、自分の推しホロメンが〈森カリオペ〉で、自分のアーカイブのホロメンが8枚以上あるなら、自分のデッキを1枚引ける。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-061", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-061_C.png", //SRC
		"ロボ子さん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #シューター", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"紫", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>ボクと過ごす甘いひと時<br>20<br>このホロメンに〈ろぼさー〉が付いているなら、相手のセンターホロメンに特殊ダメージ20を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-062", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-062_U.png", //SRC
		"ロボ子さん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #シューター", //TAG
		"U", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"紫", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ロボ子と一緒にあそぼ<br>自分が後攻で最初のターンなら、自分のデッキから、〈ろぼさー〉2枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>ひとりじゃないよ<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-063", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-063_C.png", //SRC
		"ロボ子さん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #シューター", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"紫", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>プリンとお子様オムライス<br>自分の〈ろぼさー〉が付いているホロメンがいるなら、相手のセンターホロメンに特殊ダメージ20を与える。", //KEYWORD
		"◇<br>んーーーおいしい[๑´ڡ`๑]♡<br>30<br>自分の推しホロメンが〈ロボ子さん〉なら、自分のデッキを1枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-064", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-064_U.png", //SRC
		"ロボ子さん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #シューター", //TAG
		"U", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"紫", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>いたずらしちゃうぞ~!<br>自分の推しホロメンが〈ロボ子さん〉なら、自分の手札1~2枚をアーカイブできる:アーカイブしたカード1枚につき、自分のアーカイブの〈ろぼさー〉1枚を手札に戻す。", //KEYWORD
		"紫<br>がおー!!......ビックリした?<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-065", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-065_R.png", //SRC
		"ロボ子さん", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #シューター", //TAG
		"R", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"紫", //COLOR
		"250", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>一言芳恩<br>1stホロメンからBloomしているこのホロメンがアーツを使った時、相手のセンターホロメンかコラボホロメンに特殊ダメージ50を与える。", //KEYWORD
		"紫◇◇<br>かけがえのない日々<br>90<br>直前の相手のターンに自分のホロメンがダウンしていたなら、このアーツに必要な無色-1。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP06-066", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-066_RR.png", //SRC
		"ロボ子さん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #シューター", //TAG
		"RR", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"紫", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>どり~む_コネクト.zero<br>[センターポジション限定]自分の#0期生を持つコラボホロメンがアーツを使った時、自分のデッキから、カード1枚を公開し、アーカイブする。そしてデッキをシャッフルする。", //KEYWORD
		"紫紫◇<br>＜封印＞ ダークブライダル<br>160黄+50<br>このホロメンに〈ろぼさー〉が3枚以上付いているなら、相手のセンターホロメンかコラボホロメンに特殊ダメージ70を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-067", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-067_C.png", //SRC
		"戌神ころね", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"紫", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ホロライブの狂犬<br>自分の手札の#ゲーマーズを持つホロメン1枚をアーカイブできる:自分のデッキを1枚引く。", //KEYWORD
		"◇<br>指一本くれや!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-068", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-068_U.png", //SRC
		"戌神ころね", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ", //TAG
		"U", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"紫", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>まかしなー<br>自分のデッキから、〈ゆび〉1枚を公開し、手札に加える。そしてデッキをシャッフルする。自分のブルームエフェクト「まかしなー」はターンに1回しか使えない。", //KEYWORD
		"◇◇<br>おめでとうをありがとう!<br>50<br>自分のサポートカードが付いているホロメンがいるなら、自分のデッキを1枚引いた後、手札1枚をアーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-069", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-069_R.png", //SRC
		"戌神ころね", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ", //TAG
		"R", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"紫", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>こぉねのことだけ見ててね?♡<br>自分の〈ゆび〉が付いているホロメンがいるなら、自分のデッキを1枚引く。", //KEYWORD
		"◇<br>しばきあげパンチング<br>30+<br>このターンにこのホロメンが自分の推しスキル「無限の体力」でアクティブになっていたなら、このアーツ+50。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-070", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-070_RR.png", //SRC
		"戌神ころね", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ", //TAG
		"RR", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"紫", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>ワンダーヴァイキング<br>[センターポジション限定][ターンに1回]自分のステージの〈ゆび〉1枚をデッキの下に戻せる:このターンの間、このホロメンのアーツに必要な無色-2。", //KEYWORD
		"◇◇◇◇<br>終焉のウォウウォウアックス<br>170+緑+50<br>このターンに自分の推しスキル「無限の体力」を使っていたなら、このアーツ+40。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-071", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-071_R.png", //SRC
		"ラプラス・ダークネス", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #シューター", //TAG
		"R", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"紫", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"紫紫<br>らぷらすといっしょ!<br>80+黄+50<br>サイコロを3回振る。奇数が出た回数1回につき、このアーツ+20。", //ART1
		"紫紫紫紫紫<br>みんなかつもくせよ!<br>150黄+50<br>サイコロを5回振る。奇数が出た回数1回につき、自分のデッキを1枚引き、相手のセンターホロメンとコラボホロメンに特殊ダメージ30を与える。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-072", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-072_C.png", //SRC
		"夏色まつり", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #シューター", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"黄", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>勝てると思った?<br>このホロメンが相手の1stホロメンから受けるアーツダメージ-30。", //KEYWORD
		"◇<br>ざんね~ん<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-073", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-073_U.png", //SRC
		"夏色まつり", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #シューター", //TAG
		"U", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"黄", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>いっしょに居てくれる…?<br>自分が後攻で最初のターンで、自分の推しホロメンが〈夏色まつり〉なら、自分のデッキからLIMITEDのサポートカード1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>ありがとっ<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-074", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-074_C.png", //SRC
		"夏色まつり", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #シューター", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"黄", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>天使界隈<br>このターンに自分が使っていたサポートカード1枚につき、このターンの間、自分のセンターホロメンのアーツ+10。ただし、数える枚数は3枚まで。", //KEYWORD
		"黄<br>CURE PALE<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-075", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-075_U.png", //SRC
		"夏色まつり", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #シューター", //TAG
		"U", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"黄", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"黄◇<br>今夜はdance the night!<br>50", //ART1
		"黄黄◇<br>ダンスレッスン頑張るぞ!<br>80+<br>自分のステージの[マスコットとファン]1枚につき、サイコロを1回振る。4以上が出た回数1回につき、このアーツ+10。ただし、振れる回数は4回まで。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-076", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-076_R.png", //SRC
		"夏色まつり", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #シューター", //TAG
		"R", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"黄", //COLOR
		"250", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>レッツパフォーミング<br>自分のデッキから、[〈えびふらいおん〉か〈まつりす〉]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"黄◇<br>まつりちゃんにメロメロになれよ❤︎<br>50+<br>このアーツの対象が相手の2ndホロメンで、このターンに自分がLIMITEDのイベントを使っていたなら、このアーツ+70。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP06-077", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-077_RR.png", //SRC
		"夏色まつり", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #シューター", //TAG
		"RR", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"黄", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>Re:START<br>自分のライフが相手以下なら、自分のエールデッキの上から1枚を自分の〈夏色まつり〉に送れる。", //KEYWORD
		"黄黄◇<br>Never give up!! 夏色魂<br>140+青+50<br>このターンに自分が使っていたLIMITEDのサポートカード1枚につき、このアーツ+30。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-078", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-078_C.png", //SRC
		"大空スバル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #トリ", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"黄", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>地球&テラ<br>このホロメンのエール1枚をアーカイブできる:自分のデッキから、自分の推しホロメンと同じカード名のDebutホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>取り敢えずPOWERで頑張るっす!!!!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-079", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-079_U.png", //SRC
		"大空スバル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #トリ", //TAG
		"U", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"黄", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>Subaru Duck Dance<br>自分のアーカイブのエール1枚をこのホロメンに送れる。", //KEYWORD
		"◇<br>さ゛さ゛な゛み゛の゛音゛<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-080", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-080_R.png", //SRC
		"大空スバル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #トリ", //TAG
		"R", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"黄", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>手を繋ごう<br>自分のデッキから、[〈スバルドダック〉か〈スバ友〉]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"黄黄<br>どこへだって行ける<br>60+<br>このホロメンに付いている〈スバ友〉1枚につき、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-081", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-081_RR.png", //SRC
		"大空スバル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #トリ", //TAG
		"RR", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"黄", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>出動! ドタバタ大空警察!!<br>自分の推しホロメンが〈大空スバル〉なら、自分のステージのエール1枚をアーカイブできる:自分のデッキから、〈大空スバル〉1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"黄◇<br>GUILTY or INNOCENT<br>100赤+50<br>自分のライフが3以下なら、このホロメンのエール1枚につき、自分のエールデッキの上から1枚を自分の黄ホロメン1人に送れる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-082", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-082_R.png", //SRC
		"アーニャ・メルフィッサ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID2期生 #語学", //TAG
		"R", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"黄", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>眠らない街<br>[コラボポジション限定]自分の推しホロメンが〈アーニャ・メルフィッサ〉なら、自分の〈古代武器〉が付いている[センターホロメンとコラボホロメン]が受けるアーツダメージ-30。", //KEYWORD
		"黄<br>奇妙な来客<br>70青+50<br>このターンに自分の推しスキル「神秘の儀式」を使っていたなら、自分のアーカイブの〈アーニャ・メルフィッサ〉1~3枚を手札に戻せる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-083", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-083_R.png", //SRC
		"ラムダック", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #4期生 #トリ #ケモミミ #歌", //TAG
		"R", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"黄", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>おしまいのあじまり<br>自分の手札の〈大空スバル〉1枚を公開し、デッキの下に戻せる:自分のアーカイブの[〈角巻わため〉か〈大空スバル〉]1枚を手札に戻す。", //KEYWORD
		"黄黄黄<br>I am スバル&わため! Yeah!!<br>80<br>[コラボポジション限定]自分の推しホロメンが〈角巻わため〉か〈大空スバル〉なら、このアーツに必要な黄-1。自分のセンターホロメンが2ndホロメンの〈角巻わため〉なら、かわりに、このアーツに必要な黄-3。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンは〈角巻わため〉〈大空スバル〉としても扱う", //EXTRA
		"" //BAN
		],
	[
		"hBP06-084", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-084_U.png", //SRC
		"AIこより", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #ケモミミ", //TAG
		"U", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"◇", //COLOR
		"150", //HP
		"Spot", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>「こんこよ」、古くなっちゃったかな?<br>このホロメンがバトンタッチしてバックポジションに移動した時、このターンの間、自分のステージの〈博衣こより〉1人のアーツ+20。", //KEYWORD
		"◇<br>「ハッピーリーフ!」<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはBloomできない", //EXTRA
		"" //BAN
		],
	[
		"hBP06-085", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-085_U.png", //SRC
		"フェイバリットパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキから、同じカード名の[DebutホロメンとBuzzホロメン]1枚ずつと#Buzzグッズを持つサポートカード1枚を公開し、公開したカードを手札に加える。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP06-086", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-086_C.png", //SRC
		"愛情いっぱい召し上がれ♪", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを1枚引く。その後、自分のホロメン1人のHP100回復。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP06-087", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-087_U.png", //SRC
		"しめじダンス", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"#きのこ", //TAG
		"U", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の推しホロメンが〈儒烏風亭らでん〉でなければ使えない。<br><br>自分のエールデッキの上から1枚をアーカイブする。その後、自分のアーカイブの〈儒烏風亭らでん〉1枚を手札に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-088", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-088_C.png", //SRC
		"ドッキリうさぎ", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、直前の相手のターンに自分のホロメンがダウンしていて、自分のライフが相手より少ない時にしか使えない。<br><br>相手のセンターホロメンかコラボホロメンを選ぶ。選んだホロメンをお休みさせてバックポジションに移動させる。選んだホロメンは、次の相手のリセットステップでアクティブにならない。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP06-089", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-089_C.png", //SRC
		"ドローイングストリーム", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のエールデッキから、エール1枚を公開し、自分の#絵を持つホロメンに送る。そしてエールデッキをシャッフルする。その後、自分のアーカイブの#絵を持つホロメン1枚を手札に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP06-090", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-090_U.png", //SRC
		"ブルームステージ", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを2枚引く。その後、自分のライフが4以下なら、自分のこのターンにDebutホロメンからBloomした1stホロメン1人を、自分の手札のホロメンを使ってもう1回Bloomできる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP06-091", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-091_U.png", //SRC
		"ホロライブ1期生", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、#1期生を持つホロメンを好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP06-092", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-092_C.png", //SRC
		"マヨネーズちゅっちゅっ", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このターンの間、自分のステージの〈博衣こより〉1人のアーツ+30。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-093", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-093_U.png", //SRC
		"山田ルイ54世", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のステージのホロメン全員が#秘密結社holoXを持つホロメンでなければ使えない。<br><br>自分のデッキから、#秘密結社holoXを持つホロメン2枚を公開し、手札に加える。そしてデッキをシャッフルする。その後、自分のステージのエールの枚数が相手より少ないなら、自分のエールデッキの上から1枚を自分のホロメンに送れる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP06-094", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-094_C.png", //SRC
		"ワークアウト", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のコラボホロメンがいるか、相手のコラボホロメンがいない時にしか使えない。<br><br>このターンの間、自分のステージのホロメン1人のアーツ+20。そのホロメンがBuzzホロメンか2ndホロメンなら、かわりに、そのホロメンのアーツ+50。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP06-095", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-095_U.png", //SRC
		"IDENTIFY -AREA 15-", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のステージのホロメン全員が#ID1期生を持つホロメンでなければ使えない。<br><br>自分のデッキから、#ID1期生を持つホロメン2枚を公開し、手札に加える。そしてデッキをシャッフルする。その後、自分のエールデッキの枚数が0枚なら、このターンの間、自分の#ID1期生を持つホロメンが相手のセンターホロメンをダウンさせた時、相手のライフ-1。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP06-096", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-096_U.png", //SRC
		"2人あわせてラムダック!", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分の[〈角巻わため〉と〈大空スバル〉]1人ずつを選ぶ。自分のアーカイブのエールを選んだホロメンに1枚ずつ送る。その後、このターンの間、選んだホロメンのアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP06-097", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-097_C.png", //SRC
		"カワイイスタジャン", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"#Buzzグッズ", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◆Buzzホロメンに付いていたら能力追加<br>■このツールが付いているホロメンのHP+30。<br>■相手のメインステップの間、このツールが付いているホロメンのHPは相手の能力で減らず、変動しない。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-098", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-098_U.png", //SRC
		"鬼神刀「阿修羅」", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このツールが付いているホロメンのアーツ+10。<br><br>◆〈百鬼あやめ〉に付いていたら能力追加<br>このツールが付いているホロメンがコラボした時、自分のライフが1で、相手のコラボホロメンがいないなら、相手は、自身のバックホロメン1人をコラボポジションに移動させる(移動はコラボとしては扱わない)。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-099", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-099_U.png", //SRC
		"ゆび", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このツールが付いているホロメンのアーツ+10。<br><br>このツールを手札から〈戌神ころね〉に付けた時、自分のアーカイブの〈戌神ころね〉1枚を手札に戻せる。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-100", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-100_C.png", //SRC
		"Chattino", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのHP+10。<br><br>◆1st以上の〈ラオーラ・パンテーラ〉に付いていたら能力追加<br>自分の推しホロメンが〈ラオーラ・パンテーラ〉なら、このマスコットが付いているホロメンのHP+20。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-101", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-101_C.png", //SRC
		"ムーナびと", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのHP+20。<br><br>◆〈ムーナ・ホシノヴァ〉に付いていたら能力追加<br>[ターンに1回]このマスコットが付いているホロメンが相手のホロメンに特殊ダメージを与えた時、自分のアーカイブの青エール1枚を自分のバックホロメンに送れる。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-102", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-102_C.png", //SRC
		"えびふらいおん", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのHP+20。<br><br>◆〈夏色まつり〉に付いていたら能力追加<br>相手のターンで、このマスコットが付いているホロメンがダウンした時、このホロメンの黄エール1枚を自分の他の〈夏色まつり〉に付け替えられる。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-103", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-103_C.png", //SRC
		"まつりす", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分の[推しホロメンか#1期生を持つホロメン]の能力でサイコロを振った時、このファンをアーカイブできる:そのサイコロの目の数1つを4として扱う。<br><br>このファンは、自分の〈夏色まつり〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP06-104", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP06/hBP06-104_C.png", //SRC
		"スバ友", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「アヤカシヴァーミリオン」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"相手のターンで、このファンが付いているホロメンがダウンした時、自分のエールデッキの上から1枚を自分の〈大空スバル〉に送れる。<br><br>このファンは、自分の〈大空スバル〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD12-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD12/hSD12-001_OSR.png", //SRC
		"シオリ・ノヴェラ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"スタートデッキ 推し Advent", //PRODUCT
		"青", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-1]<br>収集家<br>[ターンに1回]自分のデッキの上から3枚を見る。その中から、サポートカード1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //SKILL
		"[ホロパワー:-3]<br>リベリオン<br>[ゲームに1回]相手のDebut以外のバックホロメン1人に、自分のアーカイブのサポートカード1枚につき、特殊ダメージ10を与える。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD12-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD12/hSD12-002_OSR.png", //SRC
		"古石ビジュー", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"スタートデッキ 推し Advent", //PRODUCT
		"紫", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>Biboo Tax<br>[ターンに1回]お互いのエールデッキの上から1枚をアーカイブする。アーカイブしたエール1色につき、自分のデッキを1枚引く。", //SKILL
		"[ホロパワー:-2]<br>古代魔石の輝き<br>[ゲームに1回]相手のセンターホロメンに、自分のアーカイブの[#Adventを持つホロメンとエール]1枚につき、特殊ダメージ10を与える。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD12-003", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD12/hSD12-003_C.png", //SRC
		"シオリ・ノヴェラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent", //TAG
		"C", //RARE
		"スタートデッキ 推し Advent", //PRODUCT
		"青", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>パレ・モンローズのお話をお聞きになったことは?<br>相手のバックホロメン1人に特殊ダメージ10を与える。", //KEYWORD
		"◇<br>アデュー、親愛なる聞き手様<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD12-004", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD12/hSD12-004_C.png", //SRC
		"シオリ・ノヴェラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent", //TAG
		"C", //RARE
		"スタートデッキ 推し Advent", //PRODUCT
		"青", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>不穏な忠告<br>20<br>このアーツは、相手のバックホロメンも対象にできる。", //ART1
		"青<br>Just a Humble, Kind Witch<br>30<br>自分のアーカイブにサポートカードが4枚以上あるなら、自分のエールデッキの上から1枚を自分の#Adventを持つホロメンに送る。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD12-005", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD12/hSD12-005_U.png", //SRC
		"シオリ・ノヴェラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent", //TAG
		"U", //RARE
		"スタートデッキ 推し Advent", //PRODUCT
		"青", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>『異世界への旅立ちと幸せ』<br>自分のアーカイブのエール1枚を自分の#Adventを持つホロメンに送る。", //KEYWORD
		"◇<br>車窓から見える星がとてもきれいよ<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD12-006", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD12/hSD12-006_R.png", //SRC
		"シオリ・ノヴェラ", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent", //TAG
		"R", //RARE
		"スタートデッキ 推し Advent", //PRODUCT
		"青", //COLOR
		"250", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>A Study in Advent<br>自分の手札のサポートカード1枚をアーカイブできる:自分のデッキから、#Adventを持つ[Debutホロメンか1stホロメン]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"青◇<br>初歩的なことよ<br>40<br>相手のホロメン1人に特殊ダメージ20を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hSD12-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD12/hSD12-007_RR.png", //SRC
		"シオリ・ノヴェラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent", //TAG
		"RR", //RARE
		"スタートデッキ 推し Advent", //PRODUCT
		"青", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>どんな知識が得られるかしら<br>[ターンに1回]このホロメンが相手のホロメンをダウンさせた時、自分のアーカイブのLIMITED以外のサポートカード1枚を手札に戻す。", //KEYWORD
		"青◇◇<br>私達を見くびらないで貰える?<br>110白+50<br>相手のDebut以外のホロメン1人に、自分のステージの#Adventを持つホロメン1人につき、特殊ダメージ10を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD12-008", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD12/hSD12-008_C.png", //SRC
		"古石ビジュー", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ベイビー", //TAG
		"C", //RARE
		"スタートデッキ 推し Advent", //PRODUCT
		"紫", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>花売りの少女<br>自分が後攻で最初のターンなら、お互いのステージのエール1枚につき、自分のデッキを1枚引く。", //KEYWORD
		"◇<br>私……この頃よく夢を見るの。<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD12-009", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD12/hSD12-009_C.png", //SRC
		"古石ビジュー", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ベイビー", //TAG
		"C", //RARE
		"スタートデッキ 推し Advent", //PRODUCT
		"紫", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>賑やかな家族<br>自分のデッキの上から3枚を見る。その中から、#Adventを持つホロメン1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //KEYWORD
		"◇<br>とっても感謝してるの<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD12-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD12/hSD12-010_U.png", //SRC
		"古石ビジュー", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ベイビー", //TAG
		"U", //RARE
		"スタートデッキ 推し Advent", //PRODUCT
		"紫", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>滲んでいく輝き<br>30", //ART1
		"紫◇<br>Your Princess AWAKENS!<br>50<br>このホロメンの紫以外のエール1枚をアーカイブできる:自分のアーカイブのホロメン1枚を手札に戻す。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD12-011", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD12/hSD12-011_RR.png", //SRC
		"古石ビジュー", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ベイビー", //TAG
		"RR", //RARE
		"スタートデッキ 推し Advent", //PRODUCT
		"紫", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ビブーと遊んでいかない?<br>自分のデッキを1枚引く。その後、自分のステージのエール1枚をアーカイブできる。アーカイブしたなら、自分のステージのホロメン1人を選ぶ。このターンの間、選んだホロメンのアーツ+40。", //KEYWORD
		"紫◇◇◇<br>キラキラぜーんぶ受け止めて!<br>110黄+50<br>お互いのアーカイブのエール1色につき、このアーツに必要な無色-1。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD12-012", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD12/hSD12-012_C.png", //SRC
		"ネリッサ・レイヴンクロフト", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #歌 #トリ", //TAG
		"C", //RARE
		"スタートデッキ 推し Advent", //PRODUCT
		"紫", //COLOR
		"140", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"紫◇◇◇<br>綾なす想いは、儚きブルー<br>80<br>自分のライフが3以下なら、このアーツに必要な無色-2。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD12-013", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD12/hSD12-013_C.png", //SRC
		"モココ・アビスガード", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ケモミミ", //TAG
		"C", //RARE
		"スタートデッキ 推し Advent", //PRODUCT
		"赤", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ハッピー☆パピー -MOCOCO-<br>自分のステージのホロメン全員が#Adventを持つホロメンなら、自分のバックポジションのDebutホロメン1人をデッキの下に戻せる:自分のデッキを2枚引く。", //KEYWORD
		"◇<br>ほんまにほんま~!!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD12-014", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD12/hSD12-014_C.png", //SRC
		"フワワ・アビスガード", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ケモミミ", //TAG
		"C", //RARE
		"スタートデッキ 推し Advent", //PRODUCT
		"青", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ハッピー☆パピー -FUWAWA-<br>自分のステージのホロメン全員が#Adventを持つホロメンなら、自分のバックポジションのDebutホロメン1人をデッキの下に戻せる:自分のエールデッキの上から1枚を自分のホロメンに送る。", //KEYWORD
		"◇<br>ほんまにほんまだよ!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD12-015", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD12/hSD12-015_U.png", //SRC
		"脱獄を果たした共犯者たち", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"スタートデッキ 推し Advent", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のステージのホロメン全員が#Adventを持つホロメンでなければ使えない。<br><br>相手のセンターホロメンに特殊ダメージ20を与える。その後、自分のアーカイブのエール1枚を自分のホロメンに送る。<br>自分の〈脱獄を果たした共犯者たち〉はターンに1回しか使えない。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD12-016", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD12/hSD12-016_C.png", //SRC
		"GEOW", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 推し Advent", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのHP+20。<br><br>このマスコットを手札から1st以上の〈古石ビジュー〉に付けた時、自分のステージのエール1枚をアーカイブできる:自分のエールデッキから、エール1枚を公開し、自分のホロメンに送る。そしてエールデッキをシャッフルする。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-104", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-104_C.png", //SRC
		"ふつうのパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 推し Advent", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキから、Debutホロメン1枚を公開し、ステージに出す。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-108", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-108_U.png", //SRC
		"じゃあ敵だね", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"スタートデッキ 推し Advent", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"相手のセンターホロメンとバックホロメン1人を交代させる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP02-077", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-077_C.png", //SRC
		"レトロパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 推し Advent", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のライフが3以下でなければ使えない。<br><br>自分のアーカイブのホロメン1枚を手札に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP04-050", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD12/hBP04-050_02_C.png", //SRC
		"シオリ・ノヴェラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent", //TAG
		"C", //RARE
		"スタートデッキ 推し Advent", //PRODUCT
		"青", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>しおり~ん!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP04-063", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD12/hBP04-063_02_C.png", //SRC
		"古石ビジュー", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ベイビー", //TAG
		"C", //RARE
		"スタートデッキ 推し Advent", //PRODUCT
		"紫", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>キラキラ コセキ!<br>相手のターンで、このホロメンがダウンした時、自分のデッキを1枚引く。", //KEYWORD
		"◇<br>ボンビジュー!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP04-096", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-096_U.png", //SRC
		"Advent", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"スタートデッキ 推し Advent", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、#Adventを持つホロメンを好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP05-074", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD12/hBP05-074_02_C.png", //SRC
		"フレンドリーパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 推し Advent", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキから、エクストラ「このホロメンはデッキに何枚でも入れられる」を持つDebutホロメン1~2枚を公開し、ステージに出す。そしてデッキをシャッフルする。Debutホロメンを2枚出したなら、さらに、自分の手札1枚をデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD01-016", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-016_C.png", //SRC
		"春先のどか", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 推し Advent", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを3枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hY04-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY04-001_C.png", //SRC
		"青エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 推し Advent", //PRODUCT
		"青", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hY05-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY05-001_C.png", //SRC
		"紫エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"", //RARE
		"スタートデッキ 推し Advent", //PRODUCT
		"紫", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブす1。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD13-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD13/hSD13-001_OSR.png", //SRC
		"エリザベス・ローズ・ブラッドフレイム", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"スタートデッキ 推し Justice", //PRODUCT
		"赤", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-3]<br>秩序の先駆者<br>[ターンに1回]自分のホロメン1人が相手からアーツダメージを受ける時、自分のステージの[Buzzか2nd]の赤ホロメン1人を選べる:そのダメージを、選んだホロメンがかわりに受ける。", //SKILL
		"[ホロパワー:-3]<br>JUST LIKE THAT<br>[ゲームに1回]自分のアーカイブの#Justiceを持つホロメン1枚をステージに出す。その後、自分のアーカイブのエール1~5枚をそのホロメンに送る。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD13-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD13/hSD13-002_OSR.png", //SRC
		"ジジ・ムリン", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"スタートデッキ 推し Justice", //PRODUCT
		"黄", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-1]<br>Boat Goes Binted<br>[ターンに1回]相手のセンターポジションとコラボポジションのホロメンを入れ替える。", //SKILL
		"[ホロパワー:-3]<br>自由奔放な『追跡者』<br>[ゲームに1回]自分のデッキから、2ndホロメンの〈ジジ・ムリン〉2枚を公開し、ステージに出す。そしてデッキをシャッフルする。その後、自分のアーカイブのエールを自分のホロメン全員に1枚ずつ送る。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD13-003", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD13/hSD13-003_C.png", //SRC
		"エリザベス・ローズ・ブラッドフレイム", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #歌", //TAG
		"C", //RARE
		"スタートデッキ 推し Justice", //PRODUCT
		"赤", //COLOR
		"140", //HP
		"Debut", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>オーッホッホッホッ!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hSD13-004", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD13/hSD13-004_C.png", //SRC
		"エリザベス・ローズ・ブラッドフレイム", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #歌", //TAG
		"C", //RARE
		"スタートデッキ 推し Justice", //PRODUCT
		"赤", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>薔薇は赤い<br>40", //ART1
		"赤◇◇◇<br>私の心の炎は青い<br>140", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD13-005", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD13/hSD13-005_U.png", //SRC
		"エリザベス・ローズ・ブラッドフレイム", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #歌", //TAG
		"U", //RARE
		"スタートデッキ 推し Justice", //PRODUCT
		"赤", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>For Justice! -ERB-<br>相手のターンで、自分の#Justiceを持つホロメンがダウンした時、自分のエールデッキの上から1枚をこのホロメンに送る。自分のギフト「For Justice! -ERB-」はターンに1回しか使えない。", //KEYWORD
		"赤◇<br>Lovely to See You, to See You, Lovely~♡<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD13-006", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD13/hSD13-006_U.png", //SRC
		"エリザベス・ローズ・ブラッドフレイム", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #歌", //TAG
		"U", //RARE
		"スタートデッキ 推し Justice", //PRODUCT
		"赤", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>Bring It On!<br>自分のステージの#Justiceを持つホロメン1人を選ぶ。このターンの間、選んだホロメンのアーツ+20。", //KEYWORD
		"◇<br>守護るべきもの<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD13-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD13/hSD13-007_RR.png", //SRC
		"エリザベス・ローズ・ブラッドフレイム", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #歌", //TAG
		"RR", //RARE
		"スタートデッキ 推し Justice", //PRODUCT
		"赤", //COLOR
		"180", //HP
		"2nd", //LEVEL
		"◇◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>猛炎のウォークライ<br>このホロメンのエール1枚につき、このホロメンのHP+10。", //KEYWORD
		"赤◇◇<br>悪斬りのカデンツァ<br>100+紫+50<br>このホロメンのエール1枚につき、このアーツ+20。このアーツで相手のホロメンをダウンさせた時、自分のエールデッキの上から1枚をこのホロメンに送る。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD13-008", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD13/hSD13-008_C.png", //SRC
		"ジジ・ムリン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice", //TAG
		"C", //RARE
		"スタートデッキ 推し Justice", //PRODUCT
		"黄", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>For Justice! -GG-<br>自分のアーカイブのエール1枚を自分の#Justiceを持つホロメンに送る。", //KEYWORD
		"◇<br>GI MURIN!!!!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hSD13-009", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD13/hSD13-009_C.png", //SRC
		"ジジ・ムリン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice", //TAG
		"C", //RARE
		"スタートデッキ 推し Justice", //PRODUCT
		"黄", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>イタズラ増殖!<br>自分が後攻で最初のターンなら、自分のデッキから、#Justiceを持つ1stホロメン1枚を公開し、ステージに出す。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>YIPPEEE<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD13-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD13/hSD13-010_C.png", //SRC
		"ジジ・ムリン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice", //TAG
		"C", //RARE
		"スタートデッキ 推し Justice", //PRODUCT
		"黄", //COLOR
		"180", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"黄<br>周囲の頭痛の種<br>40", //ART1
		"黄◇<br>悪戯好きのグレムリン<br>60", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD13-011", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD13/hSD13-011_U.png", //SRC
		"ジジ・ムリン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice", //TAG
		"U", //RARE
		"スタートデッキ 推し Justice", //PRODUCT
		"黄", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>I am Gonathan G.<br>このホロメンに重なっているDebutホロメン1枚をアーカイブできる:相手のコラボホロメンに特殊ダメージ20を与える。", //KEYWORD
		"黄◇<br>すべての意味を追い求めて<br>40+<br>このホロメンに重なっているホロメンが0枚なら、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD13-012", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD13/hSD13-012_U.png", //SRC
		"ジジ・ムリン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice", //TAG
		"U", //RARE
		"スタートデッキ 推し Justice", //PRODUCT
		"黄", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>ご苦労さん!<br>相手のターンで、自分のバックホロメンが相手から特殊ダメージを受ける時、このホロメンに重なっているホロメン1枚をアーカイブできる:このターンの間、自分のバックホロメン全員は特殊ダメージを受けない。", //KEYWORD
		"黄◇<br>負けるわけにはいかない<br>60", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD13-013", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD13/hSD13-013_RR.png", //SRC
		"ジジ・ムリン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice", //TAG
		"RR", //RARE
		"スタートデッキ 推し Justice", //PRODUCT
		"黄", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>再起のストレングス<br>[ターンに1回]自分のメインステップで、自分の〈ジジ・ムリン〉に重なっているホロメン1枚をアーカイブできる:自分のエールデッキの上から1枚をこのホロメンに送る。", //KEYWORD
		"黄◇◇◇<br>殻破りのライオット<br>90+白+50<br>このホロメンに重なっているホロメンが0枚なら、このアーツ+90。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD13-014", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD13/hSD13-014_C.png", //SRC
		"セシリア・イマーグリーン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #語学", //TAG
		"C", //RARE
		"スタートデッキ 推し Justice", //PRODUCT
		"◇", //COLOR
		"160", //HP
		"Spot", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>正義の旋律<br>[センターポジション・コラボポジション限定][ターンに1回]自分の#Justiceを持つ[DebutホロメンかSpotホロメン]がステージに出た時、自分のデッキを1枚引く。", //KEYWORD
		"◇◇<br>紅茶をどうぞ!<br>40<br>自分のエールデッキの上から1枚を自分の#Justiceを持つホロメンに送る。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはBloomできない", //EXTRA
		"" //BAN
		],
	[
		"hSD13-015", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD13/hSD13-015_C.png", //SRC
		"ラオーラ・パンテーラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #ケモミミ #絵", //TAG
		"C", //RARE
		"スタートデッキ 推し Justice", //PRODUCT
		"◇", //COLOR
		"160", //HP
		"Spot", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>正義の諧調<br>自分のステージのエール1枚をエールデッキの下に戻せる。戻したなら、自分のエールデッキから、エール1枚を公開し、自分のホロメンに送る。そしてエールデッキをシャッフルする。", //KEYWORD
		"◇<br>コーヒーをどうぞ!<br>30+<br>自分の#Justiceを持つ[センターホロメンとコラボホロメン]に異なる色のエールが付いているなら、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはBloomできない", //EXTRA
		"" //BAN
		],
	[
		"hSD13-016", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD13/hSD13-016_U.png", //SRC
		"Justice", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"スタートデッキ 推し Justice", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、#Justiceを持つホロメンを好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD13-017", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD13/hSD13-017_U.png", //SRC
		"JUSTICE, JUST LIKE THAT!!!!", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"スタートデッキ 推し Justice", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のステージのホロメン全員が#Justiceを持つホロメンでなければ使えない。<br><br>自分のステージのホロメン1人を選ぶ。選んだホロメンに重なっているホロメン1~2枚を手札に戻す。このターンの間、この能力で戻したホロメン1枚につき、選んだホロメンのアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD13-018", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD13/hSD13-018_C.png", //SRC
		"Popo", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 推し Justice", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのHP+20。<br><br>◆〈ジジ・ムリン〉に付いていたら能力追加<br>このホロメンに重なっているホロメンが0枚なら、このホロメンのアーツ+20。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-104", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-104_C.png", //SRC
		"ふつうのパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 推し Justice", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキから、Debutホロメン1枚を公開し、ステージに出す。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-088", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-088_U.png", //SRC
		"凸待ち", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"スタートデッキ 推し Justice", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のライフが相手より少ない時にしか使えない。<br><br>相手のコラボホロメンがいない時、相手は、自身のバックホロメン1人をコラボポジションに移動させる(移動はコラボとしては扱わない)。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP05-074", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD12/hBP05-074_02_C.png", //SRC
		"フレンドリーパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 推し Justice", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキから、エクストラ「このホロメンはデッキに何枚でも入れられる」を持つDebutホロメン1~2枚を公開し、ステージに出す。そしてデッキをシャッフルする。Debutホロメンを2枚出したなら、さらに、自分の手札1枚をデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD01-016", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-016_C.png", //SRC
		"春先のどか", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 推し Justice", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを3枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-019", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-019_C.png", //SRC
		"スゴイパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 推し Justice", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のエール1枚をアーカイブしなければ使えない。<br><br>自分のデッキから、Buzz以外の[1stホロメンか2ndホロメン]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hY03-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY03-001_C.png", //SRC
		"赤エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 推し Justice", //PRODUCT
		"赤", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hY06-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD07/hY06-001_C.png", //SRC
		"黄エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ 推し Justice", //PRODUCT
		"黄", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-024", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP01-024_02_C.png", //SRC
		"ベスティア・ゼータ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"白", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>ミッションスタート<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-044", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP01-044_02_C.png", //SRC
		"AZKi", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"緑", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>こんあずき~<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-092", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP01-092_02_C.png", //SRC
		"オーロ・クロニー", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"青", //COLOR
		"70", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"青<br>クロにちは~<br>10<br>このホロメンのエール1枚を、自分の他の#Promiseを持つホロメンに付け替えられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-124", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-124_C.png", //SRC
		"開拓者", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"相手のターンで、このファンが付いているホロメンがダウンした時、このファンが付いているホロメンのエール1枚を、自分の他のホロメンに付け替える。<br><br>このファンは、自分の〈AZKi〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-024", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP02-024_02_C.png", //SRC
		"大神ミオ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ #料理", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"緑", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>うちうち、うちだよ~大神ミオだよ~<br>10<br>自分のステージのエール1枚を、自分の#JPを持つホロメンに付け替えられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP02-101", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-101_C.png", //SRC
		"ミオファ", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"相手のターンで、このファンが付いているホロメンがダウンした時、自分のデッキを1枚引く。<br><br>このファンは、自分の〈大神ミオ〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-031", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP03-031_02_C.png", //SRC
		"赤井はあと", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #料理", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"赤", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>おはるーじゅ!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP03-067", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP03-067_02_C.png", //SRC
		"角巻わため", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #ケモミミ #歌", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"黄", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>こんばんドドド~!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP03-112", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-112_U.png", //SRC
		"わためいと", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"相手のターンで、このファンが付いているホロメンがダウンした時、このホロメンの黄エール1~2枚を、自分の他の〈角巻わため〉1人に付け替えられる。<br><br>このファンは、自分の〈角巻わため〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-050", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP04-050_03_C.png", //SRC
		"シオリ・ノヴェラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"青", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>しおり~ん!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP04-054", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP04-054_02_C.png", //SRC
		"ラプラス・ダークネス", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #シューター", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"紫", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>貴様ら、刮目せよ!!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP04-083", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP04-083_02_C.png", //SRC
		"桃鈴ねね", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #歌 #絵", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"黄", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>こんねね~<br>10<br>自分のステージのホロメンが5人以下の時、自分のデッキから、#5期生を持つDebutホロメン1枚を公開し、ステージに出せる。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hSD10-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD10/hSD10-002_C.png", //SRC
		"輪堂千速", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"緑", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"1", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇はじまりんど~~~!30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hSD10-013", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD10/hSD10-013_C.png", //SRC
		"ふぐ太郎", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このツールが付いている#FLOW GLOWを持つホロメンのアーツ+10。<br><br>◆#FLOW GLOWを持つホロメンに付いていたら能力追加<br>自分のエンドステップが開始する時、このターンにこのホロメンがアーツを使っていたなら使える:自分のデッキから、#FLOW GLOWを持つ[DebutホロメンかSpotホロメン]1枚を公開し、ステージに出す。然後將牌組洗牌。之後，將該成員身上裝備的1張〈ふぐ太郎〉放回牌組最下方。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD11-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD11/hSD11-002_C.png", //SRC
		"虎金妃笑虎", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"黄", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"1", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇ニコたんが~来たァー! 20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP07-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-001_OSR.png", //SRC
		"角巻わため", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"白", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"ドドドライブ<br>自分の〈角巻わため〉がアーツを使った時、自分のデッキの上から1枚をホロパワーにする。", //STAGESKILL
		"[ホロパワー:-6]<br>角ドリルしたろか?<br>[ターンに1回]このターンの間、自分のステージの〈角巻わため〉全員のアーツ+100。", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-002_OSR.png", //SRC
		"ベスティア・ゼータ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"白", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-3]<br>Good Luck, holoh3ro!<br>[ターンに1回]自分のステージのホロメン1人を選ぶ。このターンの間、選んだホロメンのアーツ+50。そのホロメンが#ID3期生を持つBuzzホロメンなら、かわりに、そのホロメンのアーツ+80。", //SKILL
		"[ホロパワー:-2]<br>不可能なんてないんだから!<br>[ゲームに1回]自分のアーカイブの[マスコットとファン]を好きな枚数選び、自分の#ID3期生を持つホロメン1人に付ける。3枚以上付けたなら、このターンの間、そのホロメンのアーツ+100。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-003", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-003_OSR.png", //SRC
		"大神ミオ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"緑", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-1]<br>神札の導き<br>[ターンに1回]自分のデッキの上から2枚を見る。その中から、カード1枚を手札に加える。そして残ったカードをデッキの上に戻す。", //SKILL
		"[ホロパワー:-2]<br>みんなのママ<br>[ゲームに1回]自分のデッキの上から6枚を見る。その中から、カード3枚を手札に加える。そして残ったカードを好きな順でデッキの上に戻す。その後、自分のホロメン全員のHP50回復。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-004", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-004_OSR.png", //SRC
		"赤井はあと", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"赤", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"はあちゃまなう<br>[ターンに1回]自分のターンで、自分の〈赤井はあと〉が自分の能力でステージからデッキに戻った時、自分のデッキを2枚引く。", //STAGESKILL
		"[ホロパワー:-2]<br>ワールドワイドな最強アイドル!<br>[ターンに1回]自分のバックポジションのDebutホロメンの〈赤井はあと〉1人をデッキの下に戻す。その後、自分のステージの〈赤井はあと〉1人を選ぶ。このターンの間、選んだホロメンのアーツ+50。", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-005", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-005_OSR.png", //SRC
		"オーロ・クロニー", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"青", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>忘却の輪の上で<br>[ターンに1回]自分のデッキを下から2枚引いた後、手札1枚をアーカイブする。", //SKILL
		"[ホロパワー:-4]<br>時間の典獄<br>[ゲームに1回]自分のセンターホロメンが2ndの〈オーロ・クロニー〉なら、このターンの後に、もう1回自分のターンを開始する。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-006", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-006_OSR.png", //SRC
		"AZKi", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"紫", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"ETERNiTY FRONTiER<br>自分のホロパワー1枚につき、自分のセンターホロメンの〈AZKi〉のアーツ+20。", //STAGESKILL
		"[ホロパワー:-1]<br>行くよ、開拓者。<br>[ターンに1回]直前の相手のターンに自分のホロメンがダウンしていたなら、自分のデッキから、イベント1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-007_OSR.png", //SRC
		"桃鈴ねね", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"黄", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>スーパーねぽらぼエナジー<br>[ターンに1回]自分のアーカイブのエールを自分の#5期生を持つ2ndホロメン全員に1枚ずつ送る。", //SKILL
		"[ホロパワー:-1]<br>ねねちの大・暴・走!<br>[ゲームに1回]自分のデッキから、Debutホロメンの〈桃鈴ねね〉1~4枚を公開し、ステージに出す。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-008", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-008_C.png", //SRC
		"角巻わため", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #ケモミミ #歌", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"白", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>もういっぺぇ<br>自分が後攻で最初のターンなら、自分の〈角巻わため〉1人を選ぶ。このターンの間、選んだホロメンはアーツを使った後、同じアーツをもう1回使える。", //KEYWORD
		"◇<br>スプリングシープ<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-009", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-009_U.png", //SRC
		"角巻わため", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #ケモミミ #歌", //TAG
		"U", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"白", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"白<br>ガブガブ!<br>20+<br>[センターポジション限定]このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-010_C.png", //SRC
		"角巻わため", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #ケモミミ #歌", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"白", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>みんなー! 楽しむぞおおー!!!!! <br>自分のデッキの上から1枚をホロパワーにする。その後、自分のホロパワーを見る。その中から1枚を手札に加える。そしてホロパワーをシャッフルする。", //KEYWORD
		"白<br>みんなの声聞けるかなー???????<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-011", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-011_C.png", //SRC
		"角巻わため", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #ケモミミ #歌", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"白", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>グルグルシープ<br>自分のデッキから、1stホロメンの〈角巻わため〉1枚を公開し、手札に加える。そしてデッキをシャッフルする。自分のブルームエフェクト「グルグルシープ」はターンに1回しか使えない。", //KEYWORD
		"◇◇◇<br>これボタン弾けちゃうよぉ<br>70<br>このホロメンに白エールが2枚以上付いているなら、このアーツに必要な無色-1。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-012", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-012_R.png", //SRC
		"角巻わため", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #ケモミミ #歌", //TAG
		"R", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"白", //COLOR
		"190", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>わたビーーーーーーーム!!!!!!<br>相手のセンターホロメンかコラボホロメンに特殊ダメージ30を与える。その後、相手は、自身のデッキを1枚引く。", //KEYWORD
		"◇<br>わたキャノンもだ!<br>20<br>自分のデッキを1枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-013", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-013_U.png", //SRC
		"角巻わため", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #ケモミミ #歌", //TAG
		"U", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"白", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>はばないすでーい!!!<br>このターンの間、自分のステージの〈角巻わため〉全員のアーツ+20。その後、自分のセンターホロメンにエールが6枚以上付いているなら、自分のデッキを2枚引く。", //KEYWORD
		"◇◇<br>センキューオーバーシープ!<br>90+紫+50<br>このホロメンに付いている〈わためいと〉1枚につき、このアーツ+50。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-014", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-014_RR.png", //SRC
		"角巻わため", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #ケモミミ #歌", //TAG
		"RR", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"白", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>キュートセクシー<br>このホロメンに重なっているホロメン1枚につき、このホロメンのHP+10。", //KEYWORD
		"白白◇<br>脳天直撃わためハンマー!<br>160赤+50<br>[センターポジション限定]このアーツで相手のホロメンをダウンさせた時、与えたダメージが残りHPをオーバーしていたなら、相手の2ndホロメン1人に、オーバーしたダメージと同じ数値の特殊ダメージを与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-015", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-015_C.png", //SRC
		"ベスティア・ゼータ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"白", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>Adopt Me?<br>自分が後攻で最初のターンなら、自分のデッキから、#ID3期生を持つBuzzホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>ノラネコ見つけた~<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-016", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-016_U.png", //SRC
		"ベスティア・ゼータ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"U", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"白", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>Pat the BAZO<br>このホロメンにマスコットが付いているなら、このホロメンのHP+30。", //KEYWORD
		"白<br>So, Tell Me Your Secrets?<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-017", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-017_C.png", //SRC
		"ベスティア・ゼータ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"白", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>holoh3ro Shopping<br>[センターポジション限定]自分の#ID3期生を持つBuzzホロメンがコラボした時、自分のステージのホロメン1人を選ぶ。このターンの間、選んだホロメンのアーツ+30。", //KEYWORD
		"◇◇<br>みんなと一緒にいる時間が好き<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-018", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-018_C.png", //SRC
		"ベスティア・ゼータ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"白", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>Horse Doko?<br>自分のデッキの上から1枚を公開する。公開したカードがサポートカードなら、そのカードを手札に加える。サポートカード以外なら、そのカードをデッキの上に戻す。", //KEYWORD
		"白<br>うまみ~うまみ~♪<br>30+<br>このターンに自分がイベントを使っていたなら、このアーツ+30。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-019", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-019_R.png", //SRC
		"ベスティア・ゼータ", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"R", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"白", //COLOR
		"230", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>準備万端!<br>自分のデッキから、[〈BAZO〉か〈Zecretary〉]1枚を公開し、自分の〈ベスティア・ゼータ〉に付ける。そしてデッキをシャッフルする。", //KEYWORD
		"白◇<br>ホロライブID初代ダンスクイーン<br>50<br>このホロメンにマスコットかファンが付いているなら、自分のデッキを1枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP07-020", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-020_U.png", //SRC
		"ベスティア・ゼータ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"U", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"白", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>Ya ya ya ya ya~!<br>サイコロを1回振る。奇数なら、相手のセンターポジションの2ndホロメンの残りHPを100にする。", //KEYWORD
		"白白<br>もっとパフォーマンスしたい!<br>100赤+50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-021", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-021_RR.png", //SRC
		"ベスティア・ゼータ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"RR", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"白", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>任務手伝ってくれる?<br>自分のアーカイブの[〈BAZO〉か〈Zecretary〉]1枚を自分のホロメンに付ける。", //KEYWORD
		"白白◇◇<br>最高のシークレットエージェント<br>160+紫+50<br>自分のステージに#ID3期生を持つBuzzホロメンがいるなら、このアーツ+40。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-022", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-022_R.png", //SRC
		"白銀ノエル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #お酒", //TAG
		"R", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"白", //COLOR
		"220", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>筋肉は裏切らない!<br>[コラボポジション限定]相手のターンで、自分の#3期生を持つセンターホロメンがダウンした時、そのホロメンを含め重なっているホロメンすべてを手札に戻す。", //KEYWORD
		"白<br>元気もりもりさんでーまっする<br>50紫+50<br>自分の#3期生を持つホロメン1人を選ぶ。このターンの間、選んだホロメンのアーツに必要な無色-1。そのホロメンが2ndホロメンの〈白銀ノエル〉なら、かわりに、そのアーツに必要な無色-2。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-023", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-023_C.png", //SRC
		"大神ミオ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ #料理", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"緑", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>占いパワー注入!<br>自分が後攻で最初のターンなら、自分のデッキの上から3枚を見る。その中から、カード1枚を手札に加える。そして残ったカードを好きな順でデッキの上に戻す。", //KEYWORD
		"◇<br>MIOON!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-024", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-024_U.png", //SRC
		"大神ミオ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ #料理", //TAG
		"U", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"緑", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>ウチの大切な家族<br>[ターンに1回]このホロメンに〈ミオファ〉が付いた時、自分のデッキを1枚引く。", //KEYWORD
		"緑<br>今日もいっぱい笑っていこう<br>10+<br>自分のデッキの上から1枚をアーカイブできる。アーカイブしたカードがサポートカードなら、このアーツ+30。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-025", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-025_C.png", //SRC
		"大神ミオ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ #料理", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"緑", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>抹茶パフェ~!きゅんです<br>自分のサポートカードが付いている#ゲーマーズを持つホロメン1人を選ぶ。このターンの間、選んだホロメンのアーツ+20。", //KEYWORD
		"◇<br>ゲーマーズカフェへようこそ<br>20<br>自分のアーカイブのエール1枚を自分の#ゲーマーズを持つホロメンに送る。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-026", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-026_C.png", //SRC
		"大神ミオ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ #料理", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"緑", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>早く来ないかな…<br>自分のデッキから、[〈ハトタウロス〉か〈ミオファ〉]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>ちょっとお洒落な感じでしょ?<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-027", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-027_R.png", //SRC
		"大神ミオ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ #料理", //TAG
		"R", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"緑", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ハートの女王の采配<br>このホロメン以外の自分のバックホロメン1人を選ぶ。このターンの間、選んだホロメンのアーツ+30。", //KEYWORD
		"緑緑<br>女王陛下と呼びなさい<br>70<br>[センターポジション限定]このアーツで相手のホロメンをダウンさせた時、自分のデッキを1枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-028", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-028_U.png", //SRC
		"大神ミオ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ #料理", //TAG
		"U", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"緑", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>金瞳の綺羅星<br>自分のデッキの上から2枚を見る。その中から、カード1枚を手札に加える。そして残ったカードをデッキの上に戻す。", //KEYWORD
		"緑◇<br>天まで届け、みんなの願い<br>90+青+50<br>自分のデッキの上から1枚をアーカイブできる。アーカイブしたカードがサポートカードなら、このアーツ+50。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-029", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-029_RR.png", //SRC
		"大神ミオ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ #料理", //TAG
		"RR", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"緑", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>緑の地母神<br>[ターンに1回]相手のターンで、このホロメンがダメージを受けた時、このホロメンにサポートカードが付いているなら、このホロメンのHP50回復。", //KEYWORD
		"◇◇◇<br>Upright Leading<br>130+黄+50<br>自分のデッキの上から1枚をアーカイブできる。アーカイブしたカードがホロメンなら、自分のエールデッキの上から1枚を自分のホロメンに送る。サポートカードなら、このアーツ+50。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-030", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-030_R.png", //SRC
		"風真いろは", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX", //TAG
		"R", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"緑", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>holoRêve -いろは-<br>BuzzホロメンからBloomした時、自分のホロメン1人のHP100回復。", //KEYWORD
		"緑緑<br>たくさんの宝物<br>100黄+50<br>このホロメンのエール2枚をアーカイブできる:自分のデッキを2枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-031", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-031_R.png", //SRC
		"アイラニ・イオフィフティーン", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #絵", //TAG
		"R", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"緑", //COLOR
		"240", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>この輝きが私達!<br>自分のホロパワーの上から2枚をアーカイブできる:自分のデッキを2枚引く。", //KEYWORD
		"緑◇<br>ひとつになる声<br>50<br>自分の推しホロメンの色が緑か青か黄なら、自分のデッキの上から1枚をホロパワーにする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP07-032", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-032_C.png", //SRC
		"輪堂千速", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"緑", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ドライブ行こうよ<br>自分が後攻で最初のターンなら、自分のデッキから、[1stホロメンの〈輪堂千速〉と〈ふぐ太郎〉]1枚ずつを公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>一陣の夜風<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-033", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-033_U.png", //SRC
		"輪堂千速", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"U", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"緑", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ティールマーメイド<br>自分のこのターンにBloomした#FLOW GLOWを持つホロメン1人を選ぶ。このターンの間、選んだホロメンのアーツ+30。", //KEYWORD
		"緑◇<br>~Something blue~ 千速<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-034", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-034_R.png", //SRC
		"輪堂千速", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"R", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"緑", //COLOR
		"190", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ぶいぶい走らせるぞ!!!<br>自分のステージのエール1枚をアーカイブできる:自分のデッキから、#FLOW GLOWを持つ[Debutホロメンか1stホロメンかSpotホロメン]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>どっちが速いｶﾅ?!?!?!<br>20+<br>このホロメンに〈ふぐ太郎〉が付いているなら、このアーツ+10。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-035", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-035_RR.png", //SRC
		"輪堂千速", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"RR", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"緑", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>Give Me Hype!!<br>このターンに自分の#FLOW GLOWを持つホロメンがBloomした回数1回につき、自分のエールデッキの上から1枚をこのホロメンに送る。", //KEYWORD
		"緑緑◇◇<br>サージングエキゾースト<br>160青+50<br>このホロメンのエールを数えて、そのすべてを好きな順でエールデッキの下に戻す。その後、自分の手札がこの能力で戻したエールの枚数と同じになるまで、自分のデッキを引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-036", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-036_C.png", //SRC
		"赤井はあと", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #料理", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"赤", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>AKAI HAATO VS HAACHAMA<br>自分が後攻で最初のターンなら、自分のデッキから、Debutホロメンの〈赤井はあと〉2枚を公開し、ステージに出す。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>どちらがお好き?♡<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-037", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-037_U.png", //SRC
		"赤井はあと", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #料理", //TAG
		"U", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"赤", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ちゃまと旅する!<br>自分のセンターホロメンが〈赤井はあと〉なら、自分のデッキを1枚引く。", //KEYWORD
		"◇<br>旅はまだ、始まったばかり。<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-038", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-038_C.png", //SRC
		"赤井はあと", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #料理", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"赤", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>幻獣グルメハンター<br>サイコロを1回振る。奇数なら、相手のセンターホロメンに特殊ダメージ20を与える。偶数なら、自分のデッキを1枚引く。", //KEYWORD
		"◇<br>hololiveEN0<br>30<br>このターンの間、自分のステージの#ENを持つホロメン全員のアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-039", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-039_C.png", //SRC
		"赤井はあと", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #料理", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"赤", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>血ゃ舞ってる奴いる!?<br>[ターンに1回]自分のターンで、自分の〈赤井はあと〉がステージからデッキに戻った時、自分のアーカイブのエール1枚をこのホロメンに送れる。", //KEYWORD
		"赤◇<br>俺の名は〝ちゃまお〟漢の中の漢だ!<br>50<br>相手のセンターホロメンに特殊ダメージ20を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-040", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-040_R.png", //SRC
		"赤井はあと", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #料理", //TAG
		"R", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"赤", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>Haachama ♥ Restaurant<br>自分のバックポジションのDebutホロメンの〈赤井はあと〉1人をデッキの下に戻せる:自分のデッキから、Buzz以外の[1stホロメンか2ndホロメン]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"赤<br>当店自慢のはあとんバーガー!<br>40", //ART1	
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-041", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-041_U.png", //SRC
		"赤井はあと", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #料理", //TAG
		"U", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"赤", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>EVERYBODY SAY HENTAI<br>相手のコラボホロメンに特殊ダメージ50を与える。", //KEYWORD
		"赤◇<br>万物に愛されちゃま計画<br>80+緑+50<br>自分のステージのエールすべてが赤エールなら、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-042", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-042_RR.png", //SRC
		"赤井はあと", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #料理", //TAG
		"RR", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"赤", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"赤赤<br>純心タランテラ<br>80紫+50<br>相手のセンターホロメンとコラボホロメンに特殊ダメージ40を与える。", //ART1
		"赤◇◇<br>幸せへの旅路<br>140+紫+50<br>このターンに自分のホロメンがステージからデッキに戻っていたなら、このアーツ+50。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-043", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-043_R.png", //SRC
		"さくらみこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #ベイビー", //TAG
		"R", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"赤", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>holoRêve -みこ-<br>3か5を選ぶ。このターンの間、自分の推しホロメンの〈さくらみこ〉と自分のステージの〈さくらみこ〉の能力でサイコロを振る時、そのサイコロの目の数すべてを選んだ数として扱う。", //KEYWORD
		"赤赤赤◇<br>桜は花に顕る<br>70+紫+50<br>このホロメンに付いている〈35P〉1枚につき、このアーツ+70し、自分のデッキを1枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-044", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-044_R.png", //SRC
		"尾丸ポルカ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ケモミミ", //TAG
		"R", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"赤", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>The Show Must Go On<br>[センターポジション・コラボポジション限定]相手のターンで、自分のファンが付いているBuzzホロメンがダウンした時、自分の推しホロメンが〈尾丸ポルカ〉なら、自分の減るライフ-1。", //KEYWORD
		"赤赤◇<br>スタッフファーストです!<br>120<br>自分のデッキの上から2枚をアーカイブする。その後、自分のアーカイブのスタッフ1枚を手札に戻せる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN,
		],
	[
		"hBP07-045", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-045_R.png", //SRC
		"ハコス・ベールズ", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #ケモミミ", //TAG
		"R", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"赤", //COLOR
		"230", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>テンション上がってきた!<br>[センターポジション・コラボポジション限定]自分のSP推しスキルを使った時、自分のデッキの上から1枚をホロパワーにする。", //KEYWORD
		"赤赤◇<br>キミがいないと楽しくないもん<br>20+<br>自分の手札1枚につき、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP07-046", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-046_C.png", //SRC
		"エリザベス・ローズ・ブラッドフレイム", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #歌", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"赤", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>後の先を取る!<br>自分が後攻で最初のターンなら、自分のデッキから、[1stホロメンの〈エリザベス・ローズ・ブラッドフレイム〉と〈Thorn〉]1枚ずつを公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>Onwards and Upwards!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-047", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-047_U.png", //SRC
		"エリザベス・ローズ・ブラッドフレイム", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #歌", //TAG
		"U", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"赤", //COLOR
		"120", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>…Very well.<br>自分の推しホロメンが〈エリザベス・ローズ・ブラッドフレイム〉なら、自分のデッキの上から1枚をホロパワーにする。", //KEYWORD
		"赤<br>さあ、かかってくるといい<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-048", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-048_R.png", //SRC
		"エリザベス・ローズ・ブラッドフレイム", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #歌", //TAG
		"R", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"赤", //COLOR
		"260", //HP
		"1st", //LEVEL
		"◇◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>Queen of Impersonation<br>このホロメンは、自分のステージの#ENを持つホロメン全員のアーツを、すべて使える(アーツを使うためのエールは必要)。", //KEYWORD
		"赤◇<br>Because I love people's voices<br>60<br>自分のアーカイブの#ENを持つホロメン1枚を手札に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP07-049", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-049_RR.png", //SRC
		"エリザベス・ローズ・ブラッドフレイム", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #歌", //TAG
		"RR", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"赤", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>絢爛のアインザッツ<br>[センターポジション・コラボポジション限定]自分のホロメンが相手のホロメンをダウンさせた時、自分のホロメン1人を選ぶ。このターンの間、選んだホロメン1人のアーツに必要な無色-2。", //KEYWORD
		"赤◇◇<br>不撓のコンチェルタート<br>130+黄+50<br>自分のライフが4以下なら、このアーツ+30。自分のライフが2以下なら、かわりに、このアーツ+60。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-050", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-050_C.png", //SRC
		"オーロ・クロニー", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"青", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>この日が来た!<br>自分が後攻で最初のターンなら、自分のセンターホロメンの〈オーロ・クロニー〉を、自分の手札の1stホロメンを使ってBloomできる。この能力では最初のターンでもBloomできる。", //KEYWORD
		"◇<br>金色のルアー<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-051", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-051_U.png", //SRC
		"オーロ・クロニー", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise", //TAG
		"U", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"青", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>TAKE YOUR TIME<br>自分のステージのエール1枚をこのホロメン以外の自分の#Promiseを持つホロメンに付け替えられる。", //KEYWORD
		"◇<br>Check This Out Yo 🕶️<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-052", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-052_C.png", //SRC
		"オーロ・クロニー", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"青", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>お時間ですわ!<br>自分のアーカイブのマスコット1枚をこのホロメンに付けられる。", //KEYWORD
		"◇<br>私の新キャッチフレーズ。どうだい?<br>30+<br>自分のステージに〈オーロ・クロニー〉以外の#Promiseを持つホロメンがいるなら、このアーツ+10。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-053", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-053_C.png", //SRC
		"オーロ・クロニー", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"青", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>時を超えた約束<br>自分のステージの#Promiseを持つホロメン1人を選ぶ。このターンの間、選んだホロメンのアーツ+20。", //KEYWORD
		"青◇<br>Everlasting Flower<br>50<br>自分のエールデッキの上から1枚を自分の#Promiseを持つホロメンに送る。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-054", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-054_R.png", //SRC
		"オーロ・クロニー", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise", //TAG
		"R", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"青", //COLOR
		"250", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"青<br>I'm pretty shy…uwu<br>50<br>自分のエールデッキの上から1枚を自分の#Promiseを持つBuzzホロメンに送る。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP07-055", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-055_U.png", //SRC
		"オーロ・クロニー", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise", //TAG
		"U", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"青", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>約束の未来へ<br>自分のステージの#Promiseを持つホロメン1人を選ぶ。このターンの間、選んだホロメンのアーツ+50。", //KEYWORD
		"青◇<br>Life Goes On<br>90白+50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-056", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-056_RR.png", //SRC
		"オーロ・クロニー", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise", //TAG
		"RR", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"青", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>時界を統べし者<br>[センターポジション限定]自分のパフォーマンスステップが開始する時、このホロメン以外の自分の〈オーロ・クロニー〉1人を、このホロメンに重なっているホロメンを使ってBloomできる。", //KEYWORD
		"青青◇◇<br>You're not ready for me.<br>80+赤+50<br>このホロメンのエール1枚を自分の他の#Promiseを持つホロメンに付け替えられる。その後、自分の推しホロメンが〈オーロ・クロニー〉なら、このアーツ+100。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-057", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-057_R.png", //SRC
		"猫又おかゆ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ", //TAG
		"R", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"青", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>君と遊ぶとドキドキしちゃう…<br>相手のホロメン1人に特殊ダメージ30を与える。", //KEYWORD
		"青青◇<br>おりゃー!!油断したでしょ~<br>100赤+50<br>自分の推しホロメンが〈猫又おかゆ〉で、相手のHPが100以上減っているバックホロメンがいるなら、相手のホロメン1人に特殊ダメージ50を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-058", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-058_R.png", //SRC
		"こぼ・かなえる", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"R", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"青", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>Happy For You<br>自分のエールデッキから、自分のステージの#ID3期生を持つホロメン1人と同色のエール1枚を公開し、自分のホロメンに送る。そしてエールデッキをシャッフルする。", //KEYWORD
		"青◇◇<br>MANTAP LEE!!<br>60<br>相手のHPが減っているバックホロメンが3人以上いるなら、自分のデッキを2枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-059", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-059_C.png", //SRC
		"シオリ・ノヴェラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"青", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>It's Time to Play Dress-up!<br>自分が後攻で最初のターンなら、自分のアーカイブのサポートカード1枚を手札に戻す。", //KEYWORD
		"◇<br>A Cozy, Spooky Night Together<br>10<br>相手のホロメン1人に特殊ダメージ10を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-060", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-060_U.png", //SRC
		"シオリ・ノヴェラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent", //TAG
		"U", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"青", //COLOR
		"190", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>食料解剖<br>10", //ART1
		"青<br>Don't Let Her Cook!<br>50<br>このアーツは、自分のアーカイブにサポートカードが4枚以上なければ使えない。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-061", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-061_R.png", //SRC
		"シオリ・ノヴェラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent", //TAG
		"R", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"青", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>A New Chapter Begins!<br>自分の推しホロメンが〈シオリ・ノヴェラ〉なら、自分のデッキの上から4枚を見る。その中から、サポートカード1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //KEYWORD
		"青<br>逃がす訳がないでしょう?<br>20<br>相手のバックホロメン1人に特殊ダメージ20を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-062", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-062_RR.png", //SRC
		"シオリ・ノヴェラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent", //TAG
		"RR", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"青", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>A New Crime & A New Me<br>自分の手札のサポートカード2枚をアーカイブできる:自分のステージのホロメン1人を選ぶ。このターンの間、選んだホロメンのアーツ+50。", //KEYWORD
		"青<br>解き放たれた禁断の知識<br>60+赤+50<br>自分のアーカイブのエール1枚を自分の#Adventを持つホロメンに送る。その後、自己的推しホロメンが〈シオリ・ノヴェラ〉で、このホロメンにエールが4枚以上付いているなら、このアーツ+100。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-063", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-063_C.png", //SRC
		"AZKi", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"紫", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ドキドキ夜キャンプ…<br>自分が後攻で最初のターンで、自分の推しホロメンが〈AZKi〉なら、相手のステージのエール1枚をエールデッキの下に戻す。", //KEYWORD
		"◇<br>君とぴったり密着空間<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-064", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-064_U.png", //SRC
		"AZKi", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"U", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"紫", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>ゆっくりしにおいで♡<br>20<br>自分のデッキから、〈開拓者〉1枚を公開し、自分の〈AZKi〉に付ける。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-065", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-065_C.png", //SRC
		"AZKi", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"紫", //COLOR
		"190", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>盛り上がっていこう!<br>30<br>自分のデッキを1枚引いた後、手札1枚をアーカイブする。", //ART1
		"紫◇◇◇<br>みんなの声聞かせてええええええ!!!<br>120", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-066", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-066_C.png", //SRC
		"AZKi", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"紫", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>仮想世界の伴走する歌姫<br>自分のホロメン1人のHP30回復。その後、自分のステージのホロメン1人を選ぶ。このターンの間、選んだホロメンのアーツ+10。", //KEYWORD
		"◇<br>音楽と歌うことが大好き!<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-067", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-067_R.png", //SRC
		"AZKi", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"R", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"紫", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ROMANTiC NiGHT<br>自分のデッキの上から4枚を見る。その中から、〈AZKi〉1枚を公開し、手札に加える。運して残ったカードを好きな順でデッキの下に戻す。", //KEYWORD
		"紫◇<br>君と二人きりの夜<br>40<br>自分の手札1枚をアーカイブできる:相手のセンターホロメンかコラボホロメンに特殊ダメージ20を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-068", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-068_U.png", //SRC
		"AZKi", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"U", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"紫", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>共に歩んできた軌跡<br>このターンの間、自分のステージの異なるカード名の#0期生を持つホロメン1人につき、このホロメンのアーツ+20。", //KEYWORD
		"◇◇<br>ホワイトデーのお返し、待ってるね<br>100黄+50", //ART1
		"", //ART2
		"", //ART3",
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-069", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-069_RR.png", //SRC
		"AZKi", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"RR", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"紫", //COLOR
		"220", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"紫◇◇<br>君と新たな開拓の地へ<br>140緑+50<br>自分のデッキを2枚引く。", //ART1
		"紫紫紫◇<br>紡いだ軌跡 すべてに捧ぐ歌<br>200緑+50<br>自分の推しホロメンが〈AZKi〉なら、自分のホロパワーの上から4枚をアーカイブできる：自分のアーカイブに〈フロンティアスピリット〉が4枚あるなら、相手のライフ-1。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-070", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-070_R.png", //SRC
		"癒月ちょこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #料理", //TAG
		"R", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"紫", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>今日のご飯、何がいーい?<br>自分のデッキの上から3枚を見る。その中から、#料理を持つホロメン1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //KEYWORD
		"紫<br>がんばって美味しいの作るね♡<br>30<br>自分の#料理を持つホロメンを1人選ぶ。このターンに自分が使っていた#食べ物を持つイベント1枚につき、このターンの間、選んだホロメンのアーツに必要な無色-1。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-071", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-071_C.png", //SRC
		"ラプラス・ダークネス", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #シューター", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>おい、お前<br>自分のデッキの上から5枚を見る。その中から、Debutの紫ホロメン1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //KEYWORD
		"紫<br>手作りの朝ごはんを要求する<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-072", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-072_U.png", //SRC
		"ラプラス・ダークネス", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #シューター", //TAG
		"U", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"紫", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>Secret Love -La+-<br>自分のステージの#秘密結社holoXを持つホロメン1人を選び、サイコロを3回振る。このターンの間、この能力で奇數が出た回數1回につき、選んだホロメンのアーツ+10。", //KEYWORD
		"紫◇<br>吾輩との秘密だぞ<br>60", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-073", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-073_R.png", //SRC
		"ラプラス・ダークネス", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #シューター #歌", //TAG
		"R", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"紫", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ライブだー!!!!!!!!!<br>このターンの間、このホロメンのアーツに必要な無色-2。", //KEYWORD
		"◇◇<br>吾輩の歌聴いてくれる奴いるううう!?!?<br>30<br>自分のデッキから、〈ラプラス・ダークネス〉1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-074", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-074_RR.png", //SRC
		"ラプラス・ダークネス", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #シューター #歌", //TAG
		"RR", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"紫", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ラッシュ行きます<br>自分のデッキの上から3枚を見る。その中から、ホロメンを好きな枚数公開し、公開したホロメンを手札に加える。運して残ったカードを好きな順でデッキの下に戻す。", //KEYWORD
		"紫◇◇<br>吾輩の歌を聴けえええええええ!!!!<br>110+緑+50<br>自分のセンターホロメンの色が紫なら、このアーツ+40。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-075", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-075_R.png", //SRC
		"古石ビジュー", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ベイビー", //TAG
		"R", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"紫", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>闇夜のハンター<br>このホロメンのアーツの対象が自分のアーカイブのエールと同色の相手のホロメンなら、このホロメンのアーツダメージは軽減されない。", //KEYWORD
		"紫<br>CODE:81800<br>70+青+50<br>このホロメンにエールが3枚以上付いているなら、お互いのアーカイブのエール1枚につき、このアーツ+10。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-076", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-076_R.png", //SRC
		"ネリッサ・レイヴンクロフト", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #歌 #トリ", //TAG
		"R", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"紫", //COLOR
		"260", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>SUGOISUGOIDEKAI<br>自分の推しホロメンが〈ネリッサ・レイヴンクロフト〉なら、自分のデッキを1枚引き、自分の手札1枚をホロパワーにする。", //KEYWORD
		"紫◇<br>あら、捕まえられちゃった!<br>50+<br>自分のホロパワー1枚をアーカイブできる:このアーツ+30。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP07-077", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-077_C.png", //SRC
		"桃鈴ねね", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #歌 #絵", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"黄", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>あぱぱ<br>自分が後攻で最初のターンなら、自分のデッキから、#5期生を持つ2ndホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>ねね、酔っちゃった~<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-078", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-078_U.png", //SRC
		"桃鈴ねね", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #歌 #絵", //TAG
		"U", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"黄", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>君もこっちにおいで~!<br>自分のデッキの上から5枚を見る。その中から、〈ねっ子〉1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //KEYWORD
		"◇<br>ねねと一緒に楽しもう!!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-079", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-079_C.png", //SRC
		"桃鈴ねね", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #歌 #絵", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"黄", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ねねちライブスタート!<br>自分のアーカイブのエール1枚をこのホロメンに送れる。", //KEYWORD
		"◇<br>ご自由にお使いください!<br>30<br>自分のデッキから、〈やめなー〉1枚を公開し、自分のホロメンに付ける。連してデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-080", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-080_C.png", //SRC
		"桃鈴ねね", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #歌 #絵", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"黄", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>オレンジアイドル!<br>[ターンに1回]自分の推しホロメンが〈桃鈴ねね〉なら、自分のメインステップに使える:自分のアーカイブの〈ねっ子〉1枚をこのホロメンに付ける。", //KEYWORD
		"黄<br>さいくーにくぅわいい<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-081", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-081_R.png", //SRC
		"桃鈴ねね", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #歌 #絵", //TAG
		"R", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"黄", //COLOR
		"180", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>桃鈴ねねは昆虫博士になる!<br>自分のホロパワーが4枚以上で、相手のコラボホロメンがいないなら、相手は、自身のバックホロメン1人をコラボポジションに移動させる(移動はコラボとしては扱わない)。", //KEYWORD
		"黄黄<br>君のハートをブルロック!<br>30<br>このホロメンに〈ギラファノコギリクワガタ〉が付いているなら、このアーツダメージは、アーツの対象のホロメンのかわりに、相手のセンターホロメンとコラボホロメンに与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-082", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-082_U.png", //SRC
		"桃鈴ねね", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #歌 #絵", //TAG
		"U", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"黄", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ねぽらぼが最強です!!!!!!!!!!!!!<br>自分のデッキから、#5期生を持つ2ndホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>アチョ~~~!<br>50青+50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-083", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-083_RR.png", //SRC
		"桃鈴ねね", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #歌 #絵", //TAG
		"RR", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"黄", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>みんなのエナジードリンク<br>[センターポジション限定]次の相手のターン終了時まで、お互いのステージのホロメン全員のアーツ+40。さらに、自分のステージの2ndホロメンの〈桃鈴ねね〉全員のアーツ+60。", //KEYWORD
		"黄◇◇<br>オーバーチアリーディング<br>100赤+50<br>相手の[センターホロメンかコラボホロメン]のエール1枚をエールデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-084", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-084_R.png", //SRC
		"夏色まつり", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #シューター", //TAG
		"R", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"黄", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>一緒にゲームしよ<br>相手のターンで、このホロメンがダウンした時、自分のアーカイブのLIMITEDのサポートカード1枚をデッキの下に戻せる。戻したなら、このホロメンをアーカイブするかわりに手札に戻す。", //KEYWORD
		"黄◇<br>やっぱり、FPSとか?<br>90青+50<br>自分のアーカイブのエール1枚を自分のホロメンに送る。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-085", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-085_R.png", //SRC
		"不知火フレア", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ハーフエルフ", //TAG
		"R", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"黄", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>私のとっておき!<br>自分のターンで、このホロメンがコラボポジションに移動した時、自分のデッキの上から3枚を見る。その中から、〈不知火フレア〉1枚を公開し、手札に加える。そして残ったカードをアーカイブする。", //KEYWORD
		"黄<br>元気いっぱいカラフルパフェ<br>20+<br>自分の推しホロメンが〈不知火フレア〉なら、自己的〈不知火フレア〉1人を選ぶ。このターンの間、選んだホロメンのエール1枚につき、選んだホロメンのアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-086", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-086_R.png", //SRC
		"ジジ・ムリン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice", //TAG
		"R", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"黄", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>執念のチェイサー<br>自分の〈ジジ・ムリン〉1人を選ぶ。このターンの間、選んだホロメンのアーツは、相手のHPが減っているバックホロメンも対象にできる。", //KEYWORD
		"黄黄◇<br>追撃のライオット<br>160+青+50<br>このアーツの対象が、相手のHPが減っているホロメンなら、このアーツ+30。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-087", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-087_C.png", //SRC
		"虎金妃笑虎", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"黄", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ニコたん出動!<br>自分が後攻で最初のターンなら、自分のエールデッキの上から2枚をアーカイブできる:自分のステージの#FLOW GLOWを持つホロメン1人を選ぶ。このターンの間、選んだホロメンのアーツ+20。", //KEYWORD
		"◇<br>現行犯逮捕だ<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-088", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-088_U.png", //SRC
		"虎金妃笑虎", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"U", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"黄", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>虎の威<br>自分のバックポジションの#FLOW GLOWを持つ1stホロメン全員は相手から特殊ダメージを受けない。", //KEYWORD
		"黄◇<br>みんなが居るから幸せだ!<br>50+<br>このターンに自己的ステージのエールがアーカイブされていたなら、このアーツ+30。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-089", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-089_R.png", //SRC
		"虎金妃笑虎", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"R", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"黄", //COLOR
		"180", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>っしゃ反撃抜刀<br>直前の相手のターンに自分の#FLOW GLOWを持つホロメンがダウンしていたなら、自分のデッキを2枚引く。自分のブルームエフェクト「っしゃ反撃抜刀」はターンに1回しか使えない。", //KEYWORD
		"黄<br>スッゲーワクワクするしょ!!<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-090", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-090_RR.png", //SRC
		"虎金妃笑虎", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"RR", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"黄", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ここで終わっちゃう虎じゃないんだ!<br>自分のアーカイブのエール2枚を#FLOW GLOWを持つ自分のホロメン1人に送れる。", //KEYWORD
		"黄黄<br>ぶち上げる気合いだ!<br>80+白+50<br>このホロメンのエール1枚につき、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-091", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-091_C.png", //SRC
		"ライブスタッフ", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のステージのエール1枚をアーカイブしなければ使えない。<br><br>自分のアーカイブのファン1枚を自分のホロメンに付ける。付けたなら、自分のアーカイブのホロメン1枚を手札に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-092", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-092_U.png", //SRC
		"アーカイブパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のアーカイブのホロメン1~3枚をデッキに戻してシャッフルする。その後、自分のデッキを2枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP07-093", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-093_C.png", //SRC
		"うまみー!", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のコラボポジションの〈ベスティア・ゼータ〉を選ぶ。このターンの間、選んだホロメンのアーツ+40。その後、サイコロを1回振る。6以外なら、このカードをデッキに戻してシャッフルする。<br>自分の〈うまみー!〉はターンに1回しか使えない。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-094", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-094_U.png", //SRC
		"ギリわるロボ", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分の手札すべてをデッキに戻してシャッフルする。そして自分のデッキを4枚引く。自分のライフが3以下なら、かわりに、お互いの手札すべてをデッキに戻してシャッフルする。そしてそれぞれのデッキを4枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP07-095", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-095_C.png", //SRC
		"クロスインパクト", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、お互いのセンターホロメンが2ndホロメンでなければ使えない。<br><br>お互いにサイコロを1回振る。自分の出た目の数が相手以上なら、このターンの間、自分のセンターホロメンのアーツ+100。自分の出た目の数が相手より小さいなら、自分のエールデッキの上から1枚を自己的ホロメンに送る。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP07-096", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-096_U.png", //SRC
		"ちゃま旅", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のバックポジションの〈赤井はあと〉1人を選ぶ。選んだホロメンを含め重なっているホロメンすべてを好きな順でデッキの下に戻す。このターンの間、自分の〈赤井はあと〉全員のアーツに必要な無色-1。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-097", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-097_U.png", //SRC
		"時の支配者 -Promise-", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のステージのホロメン全員が#Promiseを持つホロメンでなければ使えない。<br><br>自分のデッキから、#Promiseを持つホロメン2枚を公開し、手札に加える。そしてデッキをシャッフルする。その後、自分のライフが相手より少ないなら、自分のステージのホロメン1人を選ぶ。このターンの間、選んだホロメンのアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP07-098", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-098_U.png", //SRC
		"ビッグゴッドミオーンの占い", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の推しホロメンが〈大神ミオ〉でなければ使えない。<br><br>自分のデッキの上から3枚を公開する。このターンの間、この能力で公開したサポートカード1枚につき、自分のステージのホロメン全員のアーツ+20。そして公開したカードを好きな順でデッキの上に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP07-099", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-099_C.png", //SRC
		"ブヒー!", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを2枚引く。その後、直前の相手のターンに自分のホロメンがダウンしていたなら、自分のステージのホロメン1人を選ぶ。このターンの間、選んだホロメンのアーツ+20。さらに、直前の相手のターンにダウンしていた自分のホロメンが〈ラプラス・ダークネス〉なら、自分のデッキを2枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP07-100", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-100_U.png", //SRC
		"フロンティアスピリット", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のアーカイブの〈AZKi〉1枚を手札に戻す。その後、自分のアーカイブの〈フロンティアスピリット〉1枚につき、自分のアーカイブのエール1枚を自分の〈AZKi〉1人に送る。<br>自分の〈フロンティアスピリット〉はターンに1回しか使えない。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-101", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-101_C.png", //SRC
		"ASMRマイク", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"#Buzzグッズ", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◆Buzzホロメンに付いていたら能力追加<br>このホロメンのアーツに必要な無色-1。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"1" //BAN
		],
	[
		"hBP07-102", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-102_U.png", //SRC
		"角巻わためのハンマー", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このツールが付いている〈角巻わため〉のアーツ+20。<br><br>◆2ndの〈角巻わため〉に付いていたら能力追加<br>■[センターポジション限定]このホロメンのアーツ+30。<br>■[センターポジション限定]このホロメンがアーツを使った時、サイコロを1回振る。3か5なら、このホロメン以外の自分のホロメン1人に特殊ダメージ50を与える。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-103", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-103_U.png", //SRC
		"ギラファノコギリクワガタ", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このツールが付いている〈桃鈴ねね〉のアーツ+20。<br><br>◆1st以上の〈桃鈴ねね〉に付いていたら能力追加<br>このホロメンのアーツダメージは軽減されない。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-104", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-104_U.png", //SRC
		"Thorn", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このツールが付いている〈エリザベス・ローズ・ブラッドフレイム〉のアーツ+20。<br><br>◆2ndの〈エリザベス・ローズ・ブラッドフレイム〉に付いていたら能力追加<br>このホロメンのHPが減っているなら、このホロメンのアーツ+20。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-105", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-105_C.png", //SRC
		"BAZO", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのアーツ+10。<br><br>◆〈ベスティア・ゼータ〉に付いていたら能力追加<br>このホロメンがアーツを使った時、自分のアーカイブのファン1枚を手札に戻す。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-106", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-106_U.png", //SRC
		"ハトタウロス", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"#白上'sキャラクター", //TAG
		"U", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのHP+20。<br><br>◆〈大神ミオ〉に付いていたら能力追加<br>このホロメンがコラボした時、このホロメンに付いている〈ハトタウロス〉1枚をデッキの上に戻せる:自分のアーカイブのホロメン1枚を手札に戻す。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-107", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-107_U.png", //SRC
		"Boros", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのHP+20。<br><br>◆〈オーロ・クロニー〉に付いていたら能力追加<br>このゲーム中に、自分の〈オーロ・クロニー〉のSP推しスキル「時間の典獄」を使っていたなら、このホロメンのアーツ+20。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-108", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-108_C.png", //SRC
		"Zecretary", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■このファンが付いているホロメンがアーツを使う時、自分の推しホロメンが〈ベスティア・ゼータ〉なら、このファンを白エールとしても扱う。<br>■相手のターンで、このファンが付いているホロメンがダメージを受けた時、このファンをアーカイブする。<br><br>このファンは、自分の〈ベスティア・ゼータ〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-109", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-109_C.png", //SRC
		"Kronies", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このファンが付いているホロメンのアーツ+10。<br><br>このファンは、自分の〈オーロ・クロニー〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP07-110", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP07/hBP07-110_C.png", //SRC
		"ねっ子", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ディーヴァフィーバー」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"[ターンに1回]このファンが付いているホロメンのBloomレベルが上がった時、自分のデッキを1枚引く。<br><br>このファンは、自分の〈桃鈴ねね〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-104", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD14/hBP01-104_02_C.png", //SRC
		"ふつうのパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ 白上フブキ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキから、Debutホロメン1枚を公開し、ステージに出す。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD14-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD14/hSD14-001_OC.png", //SRC
		"白上フブキ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OC", //RARE
		"ライブスタートデッキ 白上フブキ", //PRODUCT
		"白", //COLOR
		"4", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>みんな一緒にいくぞぉおっ<br>[ターンに1回]自分のマスコットが付いている〈白上フブキ〉1人を選ぶ。このターンの間、選んだホロメンのアーツ+20。", //SKILL
		"[ホロパワー:-2]<br>マスコッツ、アッセンブル!!<br>[ゲームに1回]自分のデッキから、マスコット1~2枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD14-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD14/hSD14-002_C.png", //SRC
		"白上フブキ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #ゲーマーズ #ケモミミ #絵", //TAG
		"C", //RARE
		"ライブスタートデッキ 白上フブキ", //PRODUCT
		"白", //COLOR
		"80", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>はじまんぼう!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD14-003", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD14/hSD14-003_C.png", //SRC
		"白上フブキ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #ゲーマーズ #ケモミミ #絵", //TAG
		"C", //RARE
		"ライブスタートデッキ 白上フブキ", //PRODUCT
		"白", //COLOR
		"70", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"白<br>今日もあなたのそばに -フブキ-<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD14-004", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD14/hSD14-004_C.png", //SRC
		"白上フブキ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #ゲーマーズ #ケモミミ #絵", //TAG
		"C", //RARE
		"ライブスタートデッキ 白上フブキ", //PRODUCT
		"白", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>白上のとこにおいでー<br>自分が後攻で最初のターンなら、自分のデッキからマスコット1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>ハイ フレンズ!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD14-005", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD14/hSD14-005_U.png", //SRC
		"白上フブキ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #ゲーマーズ #ケモミミ #絵", //TAG
		"U", //RARE
		"ライブスタートデッキ 白上フブキ", //PRODUCT
		"白", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>いっちにー、さんしー<br>自分のセンターホロメンを選ぶ。このターンの間、選んだホロメンのアーツ+10。", //KEYWORD
		"◇<br>いつでもいけるよ!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD14-006", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD14/hSD14-006_C.png", //SRC
		"白上フブキ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #ゲーマーズ #ケモミミ #絵", //TAG
		"C", //RARE
		"ライブスタートデッキ 白上フブキ", //PRODUCT
		"白", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>ようやくキミに会えた!!!<br>30", //ART1
		"白◇<br>キラキラなきーつね!<br>50", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD14-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD14/hSD14-007_U.png", //SRC
		"白上フブキ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #ゲーマーズ #ケモミミ #絵", //TAG
		"U", //RARE
		"ライブスタートデッキ 白上フブキ", //PRODUCT
		"白", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>Message for You -フブキ-<br>自分のセンターホロメンを選ぶ。このターンの間、選んだホロメンのアーツ+10。", //KEYWORD
		"◇<br>あーまいーこのきーもちー<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD14-008", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD14/hSD14-008_R.png", //SRC
		"白上フブキ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #ゲーマーズ #ケモミミ #絵", //TAG
		"R", //RARE
		"ライブスタートデッキ 白上フブキ", //PRODUCT
		"白", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>大丈夫ですよ!<br>自分のアーカイブのマスコット1枚をこのホロメンに付ける。", //KEYWORD
		"◇<br>一緒に行こう(｡•`ㅂ•´)و✧<br>20+<br>[コラボポジション限定]このホロメンにマスコットが付いているなら、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD14-009", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD14/hSD14-009_RR.png", //SRC
		"白上フブキ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #ゲーマーズ #ケモミミ #絵", //TAG
		"RR", //RARE
		"ライブスタートデッキ 白上フブキ", //PRODUCT
		"白", //COLOR
		"170", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>私は倒れちゃいけないな<br>相手のターンで、このホロメンがダウンした時、このホロメンにマスコットが付いているなら、自分のデッキを1枚引く。", //KEYWORD
		"白◇<br>胸を張って歌い続けるよ<br>90+赤+30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD14-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD14/hSD14-010_C.png", //SRC
		"holoAN", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ 白上フブキ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを3枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD14-011", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD14/hSD14-011_C.png", //SRC
		"ありよりのアリゲーター", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"#白上'sキャラクター", //TAG
		"C", //RARE
		"ライブスタートデッキ 白上フブキ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのHP+10。<br><br>◆〈白上フブキ〉に付いていたら能力追加<br>このホロメンが相手のホロメンをダウンさせた時、自分のエールデッキの上から1枚を自分のホロメンに送る。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-077", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-077_C.png", //SRC
		"レトロパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ 白上フブキ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のライフが3以下でなければ使えない。<br><br>自分のアーカイブのホロメン1枚を手札に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP02-084", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-084_U.png", //SRC
		"みっころね24", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ライブスタートデッキ 白上フブキ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを2枚引き、サイコロを1回振る:3か5か6の時、自分のデッキから、Debutホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。2か4の時、自分のデッキを1枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-017", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-017_C.png", //SRC
		"マネちゃん", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ 白上フブキ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに1枚以上なければ使えない。<br><br>自分の手札すべてをデッキに戻してシャッフルする。そして自分のデッキを5枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-019", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-019_C_02.png", //SRC
		"スゴイパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ 白上フブキ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のエール1枚をアーカイブしなければ使えない。<br><br>自分のデッキから、Buzz以外の[1stホロメンか2ndホロメン]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hY01-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY01-001_C.png", //SRC
		"白エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ 白上フブキ", //PRODUCT
		"白", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-104", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD15/hBP01-104_03_C.png", //SRC
		"ふつうのパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ 儒烏風亭らでん", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキから、Debutホロメン1枚を公開し、ステージに出す。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD15-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD15/hSD15-001_OC.png", //SRC
		"儒烏風亭らでん", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OC", //RARE
		"ライブスタートデッキ 儒烏風亭らでん", //PRODUCT
		"緑", //COLOR
		"4", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>ちょっとまつたけ~♪<br>[ターンに1回]自分のデッキから#きのこを持つイベント1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SKILL
		"[ホロパワー:-2]<br>あなたの世界を広げに行こう<br>[ゲームに1回]自分のエールデッキの上から1枚を自分の〈儒烏風亭らでん〉に送る。その後、自分のアーカイブの#きのこを持つイベント1枚を手札に戻す。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD15-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD15/hSD15-002_C.png", //SRC
		"儒烏風亭らでん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #お酒", //TAG
		"C", //RARE
		"ライブスタートデッキ 儒烏風亭らでん", //PRODUCT
		"緑", //COLOR
		"80", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>寄ってらっしゃい見てらっしゃい<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD15-003", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD15/hSD15-003_C.png", //SRC
		"儒烏風亭らでん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #お酒", //TAG
		"C", //RARE
		"ライブスタートデッキ 儒烏風亭らでん", //PRODUCT
		"緑", //COLOR
		"70", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"緑<br>今日もあなたのそばに -らでん-<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD15-004", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD15/hSD15-004_C.png", //SRC
		"儒烏風亭らでん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #お酒", //TAG
		"C", //RARE
		"ライブスタートデッキ 儒烏風亭らでん", //PRODUCT
		"緑", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>一服朝っぱらでん<br>自分が後攻で最初のターンなら、自分のエールデッキの上から1枚を自分のバックホロメンに送る。", //KEYWORD
		"◇<br>散歩でもいかがですかな?<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD15-005", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD15/hSD15-005_U.png", //SRC
		"儒烏風亭らでん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #お酒", //TAG
		"U", //RARE
		"ライブスタートデッキ 儒烏風亭らでん", //PRODUCT
		"緑", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>体力作り頑張るぞー!!!!!<br>相手のターンで、このホロメンがダウンした時、このホロメンのエール1枚を自分の他のホロメンに付け替えられる。", //KEYWORD
		"◇<br>そろそろ始めちゃいますか<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD15-006", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD15/hSD15-006_C.png", //SRC
		"儒烏風亭らでん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #お酒", //TAG
		"C", //RARE
		"ライブスタートデッキ 儒烏風亭らでん", //PRODUCT
		"緑", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"緑◇<br>世界を彩る -らでん-<br>40", //ART1
		"緑◇◇<br>ちょいと一席付き合ってみませんか?<br>60", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD15-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD15/hSD15-007_U.png", //SRC
		"儒烏風亭らでん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #お酒", //TAG
		"U", //RARE
		"ライブスタートデッキ 儒烏風亭らでん", //PRODUCT
		"緑", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>旅の前日<br>自分のデッキの上から1枚をアーカイブする。その後、自分のアーカイブのDebutホロメン1枚をステージに出せる。", //KEYWORD
		"◇<br>この博物館おもしろそう!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD15-008", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD15/hSD15-008_R.png", //SRC
		"儒烏風亭らでん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #お酒", //TAG
		"R", //RARE
		"ライブスタートデッキ 儒烏風亭らでん", //PRODUCT
		"緑", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>薄明<br>このホロメンが相手のホロメンをダウンさせた時、このホロメンのHPを20回復する。", //KEYWORD
		"緑◇<br>きのこ狩り<br>40+<br>このターンに自分が#きのこを持つイベントを使っていたなら、このアーツ+10。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD15-009", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD15/hSD15-009_RR.png", //SRC
		"儒烏風亭らでん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #お酒", //TAG
		"RR", //RARE
		"ライブスタートデッキ 儒烏風亭らでん", //PRODUCT
		"緑", //COLOR
		"170", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ザ・破天荒<br>[センターポジション限定]このターンの間、このホロメンのアーツ+20。", //KEYWORD
		"緑◇◇<br>伝統と革新をあなたに<br>90+青+30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD15-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD15/hSD15-010_C.png", //SRC
		"まつたけダンス", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"#きのこ", //TAG
		"C", //RARE
		"ライブスタートデッキ 儒烏風亭らでん", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のステージの〈儒烏風亭らでん〉1人を選ぶ。このターンの間、選んだホロメンのアーツ+10。そのホロメンに、エールが3枚以上付いているなら、かわりに、そのホロメンのアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-077", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-077_C.png", //SRC
		"レトロパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ 儒烏風亭らでん", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のライフが3以下でなければ使えない。<br><br>自分のアーカイブのホロメン1枚を手札に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP02-084", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-084_U.png", //SRC
		"みっころね24", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ライブスタートデッキ 儒烏風亭らでん", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを2枚引き、サイコロを1回振る:3か5か6の時、自分のデッキから、Debutホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。2か4の時、自分のデッキを1枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-017", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-017_C.png", //SRC
		"マネちゃん", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ 儒烏風亭らでん", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに1枚以上なければ使えない。<br><br>自分の手札すべてをデッキに戻してシャッフルする。そして自分のデッキを5枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-019", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-019_C_02.png", //SRC
		"スゴイパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ 儒烏風亭らでん", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のエール1枚をアーカイブしなければ使えない。<br><br>自分のデッキから、Buzz以外の[1stホロメンか2ndホロメン]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD14-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD14/hSD14-010_C.png", //SRC
		"holoAN", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ 儒烏風亭らでん", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを3枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hY02-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY02-001_C.png", //SRC
		"緑エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ 儒烏風亭らでん", //PRODUCT
		"緑", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-104", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD16/hBP01-104_04_C.png", //SRC
		"ふつうのパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ さくらみこ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキから、Debutホロメン1枚を公開し、ステージに出す。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD16-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD16/hSD16-001_OC.png", //SRC
		"さくらみこ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OC", //RARE
		"ライブスタートデッキ さくらみこ", //PRODUCT
		"赤", //COLOR
		"4", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>35Pこっちこっちー<br>[ターンに1回]自分の〈35P〉が付いているホロメンがいるなら、自分のデッキを1枚引く。", //SKILL
		"[ホロパワー:-2]<br>35Pいくぞー!<br>[ゲームに1回]自分のファンが付いている〈さくらみこ〉1人を選ぶ。このターンの間、選んだホロメンのアーツ+50。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD16-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD16/hSD16-002_C.png", //SRC
		"さくらみこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #ベイビー", //TAG
		"C", //RARE
		"ライブスタートデッキ さくらみこ", //PRODUCT
		"赤", //COLOR
		"80", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>さくらみこだよ~<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD16-003", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD16/hSD16-003_C.png", //SRC
		"さくらみこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #ベイビー", //TAG
		"C", //RARE
		"ライブスタートデッキ さくらみこ", //PRODUCT
		"赤", //COLOR
		"70", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"赤<br>エリート巫女アイドル! さくらみこだよ~<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD16-004", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD16/hSD16-004_C.png", //SRC
		"さくらみこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #ベイビー", //TAG
		"C", //RARE
		"ライブスタートデッキ さくらみこ", //PRODUCT
		"赤", //COLOR
		"80", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>後攻なんですｹｰﾄﾞ<br>自分が後攻で最初のターンなら、自分のデッキから〈35P〉1枚を公開し、このホロメンに付ける。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>でゃまれ!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD16-005", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD16/hSD16-005_U.png", //SRC
		"さくらみこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #ベイビー", //TAG
		"U", //RARE
		"ライブスタートデッキ さくらみこ", //PRODUCT
		"赤", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>桜風ランニング<br>20<br>サイコロを1回振る。3か5なら、自分のデッキを1枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD16-006", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD16/hSD16-006_C.png", //SRC
		"さくらみこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #ベイビー", //TAG
		"C", //RARE
		"ライブスタートデッキ さくらみこ", //PRODUCT
		"赤", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>みんなみててにぇ<br>20", //ART1
		"赤◇<br>いっくぞぉおおおお<br>50", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD16-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD16/hSD16-007_U.png", //SRC
		"さくらみこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #ベイビー", //TAG
		"U", //RARE
		"ライブスタートデッキ さくらみこ", //PRODUCT
		"赤", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>みこの膝にごろーんってして<br>相手のターンで、このホロメンがダウンした時、自分のデッキを1枚引く。", //KEYWORD
		"◇<br>みこの耳かきスキルに蕩けちゃえ<br>30+<br>[センターポジション限定]サイコロを1回振る。3か5なら、このアーツ+10。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD16-008", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD16/hSD16-008_R.png", //SRC
		"さくらみこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #ベイビー", //TAG
		"R", //RARE
		"ライブスタートデッキ さくらみこ", //PRODUCT
		"赤", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>待ってたにぇ<br>サイコロを1回振る。3か5なら、自分のアーカイブの〈35P〉1枚を手札に戻す。", //KEYWORD
		"◇<br>いっぱい遊ぼっ<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD16-009", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD16/hSD16-009_RR.png", //SRC
		"さくらみこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #ベイビー", //TAG
		"RR", //RARE
		"ライブスタートデッキ さくらみこ", //PRODUCT
		"赤", //COLOR
		"170", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>35P、ありがとうだよー!<br>このターンの間、自分のステージの〈35P〉1枚につき、このホロメンのアーツ+10。", //KEYWORD
		"赤◇◇<br>この瞬間を見せてあげたいなって<br>100+黄+30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-077", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-077_C.png", //SRC
		"レトロパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ さくらみこ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のライフが3以下でなければ使えない。<br><br>自分のアーカイブのホロメン1枚を手札に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP02-084", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-084_U.png", //SRC
		"みっころね24", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ライブスタートデッキ さくらみこ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを2枚引き、サイコロを1回振る:3か5か6の時、自分のデッキから、Debutホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。2か4の時、自分のデッキを1枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP03-107", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-107_U.png", //SRC
		"35P", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"U", //RARE
		"ライブスタートデッキ さくらみこ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■このファンが付いているホロメンがアーツを使う時、このファンを赤エールとしても扱う。<br>■このファンが付いているホロメンがダウンした時、相手は、自身のデッキを1枚引ける。<br><br>このファンは、自分の〈さくらみこ〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD01-017", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-017_C.png", //SRC
		"マネちゃん", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ さくらみこ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに1枚以上なければ使えない。<br><br>自分の手札すべてをデッキに戻してシャッフルする。そして自分のデッキを5枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-019", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-019_C_02.png", //SRC
		"スゴイパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ さくらみこ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のエール1枚をアーカイブしなければ使えない。<br><br>自分のデッキから、Buzz以外の[1stホロメンか2ndホロメン]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD14-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD14/hSD14-010_C.png", //SRC
		"holoAN", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ さくらみこ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを3枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hY03-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY03-001_C.png", //SRC
		"赤エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ さくらみこ", //PRODUCT
		"赤", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-104", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD17/hBP01-104_05_C.png", //SRC
		"ふつうのパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ 星街すいせい", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキから、Debutホロメン1枚を公開し、ステージに出す。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD17-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD17/hSD17-001_OC.png", //SRC
		"星街すいせい", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OC", //RARE
		"ライブスタートデッキ 星街すいせい", //PRODUCT
		"青", //COLOR
		"4", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-3]<br>張り切ってがんばろーー!!!<br>[ターンに1回]自分のエールデッキの上から1枚を自分のホロメンに送る。", //SKILL
		"[ホロパワー:-2]<br>流れ星<br>[ゲームに1回]自分のセンターホロメンが〈星街すいせい〉なら、相手のバックホロメン1人に特殊ダメージ50を与える。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD17-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD17/hSD17-002_C.png", //SRC
		"星街すいせい", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"C", //RARE
		"ライブスタートデッキ 星街すいせい", //PRODUCT
		"青", //COLOR
		"80", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>バーチャルアイドル・星街すいせい<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD17-003", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD17/hSD17-003_C.png", //SRC
		"星街すいせい", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"C", //RARE
		"ライブスタートデッキ 星街すいせい", //PRODUCT
		"青", //COLOR
		"70", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"青<br>今日もあなたのそばに -すいせい-<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD17-004", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD17/hSD17-004_C.png", //SRC
		"星街すいせい", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"C", //RARE
		"ライブスタートデッキ 星街すいせい", //PRODUCT
		"青", //COLOR
		"80", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ファーストスター<br>自分が後攻で最初のターンなら、相手のバックホロメン1人に特殊ダメージ20を与える。", //KEYWORD
		"◇<br>私だけの輝き<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD17-005", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD17/hSD17-005_U.png", //SRC
		"星街すいせい", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"U", //RARE
		"ライブスタートデッキ 星街すいせい", //PRODUCT
		"青", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>よーし、レッスン開始だー!<br>20<br>相手のバックホロメン1人に特殊ダメージ10を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD17-006", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD17/hSD17-006_C.png", //SRC
		"星街すいせい", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"C", //RARE
		"ライブスタートデッキ 星街すいせい", //PRODUCT
		"青", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>そろそろ始まるよ!<br>30", //ART1
		"青◇<br>みんな準備はできてる?<br>50", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD17-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD17/hSD17-007_U.png", //SRC
		"星街すいせい", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"U", //RARE
		"ライブスタートデッキ 星街すいせい", //PRODUCT
		"青", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>Message for You -すいせい-<br>[バックポジション限定]相手のバックホロメン1人に特殊ダメージ10を与える。", //KEYWORD
		"◇<br>バレンタイン……か……<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD17-008", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD17/hSD17-008_R.png", //SRC
		"星街すいせい", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"R", //RARE
		"ライブスタートデッキ 星街すいせい", //PRODUCT
		"青", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>明日への歌<br>相手のターンで、このホロメンがダウンした時、自分のデッキを1枚引く。", //KEYWORD
		"青◇<br>あなたの一番星<br>40<br>相手のバックホロメン1人に特殊ダメージ10を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD17-009", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD17/hSD17-009_RR.png", //SRC
		"星街すいせい", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"RR", //RARE
		"ライブスタートデッキ 星街すいせい", //PRODUCT
		"青", //COLOR
		"170", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>踊ったもん勝ち!<br>このターンの間、このホロメンのアーツ+20。", //KEYWORD
		"青青◇<br>キラキラの向こう側へ<br>110+紫+30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD17-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD17/hSD17-010_C.png", //SRC
		"ステラ", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ 星街すいせい", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"相手のDebut以外のバックホロメン1人に特殊ダメージ20を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"自分の〈ステラ〉はターンに1回しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP02-077", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-077_C.png", //SRC
		"レトロパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ 星街すいせい", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のライフが3以下でなければ使えない。<br><br>自分のアーカイブのホロメン1枚を手札に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP02-084", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-084_U.png", //SRC
		"みっころね24", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ライブスタートデッキ 星街すいせい", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを2枚引き、サイコロを1回振る:3か5か6の時、自分のデッキから、Debutホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。2か4の時、自分のデッキを1枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-017", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-017_C.png", //SRC
		"マネちゃん", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ 星街すいせい", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに1枚以上なければ使えない。<br><br>自分の手札すべてをデッキに戻してシャッフルする。そして自分のデッキを5枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-019", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-019_C_02.png", //SRC
		"スゴイパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ 星街すいせい", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のエール1枚をアーカイブしなければ使えない。<br><br>自分のデッキから、Buzz以外の[1stホロメンか2ndホロメン]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD14-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD14/hSD14-010_C.png", //SRC
		"holoAN", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ 星街すいせい", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを3枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hY04-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY04-001_C.png", //SRC
		"青エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ 星街すいせい", //PRODUCT
		"青", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-104", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD18/hBP01-104_06_C.png", //SRC
		"ふつうのパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ 森カリオペ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキから、Debutホロメン1枚を公開し、ステージに出す。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD18-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD18/hSD18-001_OC.png", //SRC
		"森カリオペ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OC", //RARE
		"ライブスタートデッキ 森カリオペ", //PRODUCT
		"紫", //COLOR
		"4", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>ライミング<br>[ターンに1回]自分のデッキの上から2枚をアーカイブする。その後、自分のデッキを1枚引く。", //SKILL
		"[ホロパワー:-2]<br>世界を繋げるラップ<br>[ゲームに1回]自分のアーカイブにホロメンが6枚以上あるなら、このターンの間、自分のステージの〈森カリオペ〉全員のアーツ+30。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD18-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD18/hSD18-002_C.png", //SRC
		"森カリオペ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #歌", //TAG
		"C", //RARE
		"ライブスタートデッキ 森カリオペ", //PRODUCT
		"紫", //COLOR
		"80", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>Nice to reap you<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD18-003", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD18/hSD18-003_C.png", //SRC
		"森カリオペ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #歌", //TAG
		"C", //RARE
		"ライブスタートデッキ 森カリオペ", //PRODUCT
		"紫", //COLOR
		"70", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"紫<br>今日もあなたのそばに -カリオペ-<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD18-004", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD18/hSD18-004_C.png", //SRC
		"森カリオペ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #歌", //TAG
		"C", //RARE
		"ライブスタートデッキ 森カリオペ", //PRODUCT
		"紫", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>みーなさんっ<br>自分が後攻で最初のターンなら、自分のデッキの上から1枚をアーカイブする。その後、自分のデッキを1枚引く。", //KEYWORD
		"◇<br>あたためて貰えますか…?<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD18-005", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD18/hSD18-005_U.png", //SRC
		"森カリオペ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #歌", //TAG
		"U", //RARE
		"ライブスタートデッキ 森カリオペ", //PRODUCT
		"紫", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>死神式ストレッチ<br>自分のツールが付いているホロメンがいるなら、相手のセンターホロメンに特殊ダメージ10を与える。", //KEYWORD
		"◇<br>一緒に、どう?<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD18-006", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD18/hSD18-006_C.png", //SRC
		"森カリオペ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #歌", //TAG
		"C", //RARE
		"ライブスタートデッキ 森カリオペ", //PRODUCT
		"紫", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>これから、頑張る。<br>30", //ART1
		"紫◇<br>負けない。諦めない。<br>50", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD18-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD18/hSD18-007_U.png", //SRC
		"森カリオペ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #歌", //TAG
		"U", //RARE
		"ライブスタートデッキ 森カリオペ", //PRODUCT
		"紫", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>ちょっとした特別なプレゼント<br>相手のターンで、このホロメンがダウンした時、自分のデッキの上から1枚をアーカイブする。", //KEYWORD
		"◇<br>手伝ってもらって助かるよ<br>30+<br>このホロメンにツールが付いているなら、このアーツ+10。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD18-008", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD18/hSD18-008_R.png", //SRC
		"森カリオペ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #歌", //TAG
		"R", //RARE
		"ライブスタートデッキ 森カリオペ", //PRODUCT
		"紫", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ロックンロールリッパー<br>自分のデッキの上から1枚をアーカイブする。", //KEYWORD
		"紫◇<br>OK、もう一曲行こう!<br>40<br>[センターポジション限定]自分のアーカイブのツール1枚を手札に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD18-009", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD18/hSD18-009_RR.png", //SRC
		"森カリオペ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #歌", //TAG
		"RR", //RARE
		"ライブスタートデッキ 森カリオペ", //PRODUCT
		"紫", //COLOR
		"160", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ペイルライダー<br>自分のアーカイブにホロメンが6枚以上あるなら、相手のセンターホロメンに特殊ダメージ20を与える。", //KEYWORD
		"紫紫<br>刻むぞ冥界のビート<br>90+緑+30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-077", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-077_C.png", //SRC
		"レトロパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ 森カリオペ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のライフが3以下でなければ使えない。<br><br>自分のアーカイブのホロメン1枚を手札に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP02-084", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-084_U.png", //SRC
		"みっころね24", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ライブスタートデッキ 森カリオペ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを2枚引き、サイコロを1回振る:3か5か6の時、自分のデッキから、Debutホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。2か4の時、自分のデッキを1枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP02-088", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-088_U.png", //SRC
		"森カリオペの鎌", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"", //TAG
		"U", //RARE
		"ライブスタートデッキ 森カリオペ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このツールが付いているホロメンのアーツ+10。<br><br>◆1st以上の〈森カリオペ〉に付いていたら能力追加<br>このツールをホロメンに手札から付けた時、自分のデッキの上から1枚をアーカイブする。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD01-017", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-017_C.png", //SRC
		"マネちゃん", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ 森カリオペ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに1枚以上なければ使えない。<br><br>自分の手札すべてをデッキに戻してシャッフルする。そして自分のデッキを5枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD14-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD14/hSD14-010_C.png", //SRC
		"holoAN", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ 森カリオペ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを3枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hY05-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY05-001_C.png", //SRC
		"紫エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ 森カリオペ", //PRODUCT
		"紫", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-104", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD19/hBP01-104_07_C.png", //SRC
		"ふつうのパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ 大空スバル", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキから、Debutホロメン1枚を公開し、ステージに出す。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD19-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD19/hSD19-001_OC.png", //SRC
		"大空スバル", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OC", //RARE
		"ライブスタートデッキ 大空スバル", //PRODUCT
		"黄", //COLOR
		"4", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-3]<br>ごめんｹﾄﾞ<br>[ターンに1回]自分のアーカイブのホロメン1枚を手札に戻す。", //SKILL
		"[ホロパワー:-2]<br>おさんぽスバル<br>[ゲームに1回]自分のアーカイブのエールを自分の〈大空スバル〉1~2人に1枚ずつ送る。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD19-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD19/hSD19-002_C.png", //SRC
		"大空スバル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #トリ", //TAG
		"C", //RARE
		"ライブスタートデッキ 大空スバル", //PRODUCT
		"黄", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>あじまるあじまる~<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD19-003", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD19/hSD19-003_C.png", //SRC
		"大空スバル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #トリ", //TAG
		"C", //RARE
		"ライブスタートデッキ 大空スバル", //PRODUCT
		"黄", //COLOR
		"80", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"黄<br>今日もあなたのそばに -スバル-<br>20+<br>自分のライフが2以下なら、このアーツ+10。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD19-004", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD19/hSD19-004_C.png", //SRC
		"大空スバル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #トリ", //TAG
		"C", //RARE
		"ライブスタートデッキ 大空スバル", //PRODUCT
		"黄", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>大空スマイル<br>自分が後攻で最初のターンなら、自分のデッキから、Debutホロメン1枚を公開し、ステージに出す。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>しゅばぁ<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD19-005", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD19/hSD19-005_U.png", //SRC
		"大空スバル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #トリ", //TAG
		"U", //RARE
		"ライブスタートデッキ 大空スバル", //PRODUCT
		"黄", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>ダンスレッスンなんですｹｰﾄﾞ<br>このホロメンが相手のセンターホロメンから受けるダメージ-10。", //KEYWORD
		"◇<br>いっちにー、ホワッ、ホワッ!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD19-006", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD19/hSD19-006_C.png", //SRC
		"大空スバル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #トリ", //TAG
		"C", //RARE
		"ライブスタートデッキ 大空スバル", //PRODUCT
		"黄", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>いっぱい頑張る!<br>20", //ART1
		"黄◇<br>いっぱい楽しむ!<br>40", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD19-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD19/hSD19-007_U.png", //SRC
		"大空スバル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #トリ", //TAG
		"U", //RARE
		"ライブスタートデッキ 大空スバル", //PRODUCT
		"黄", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>青春エール<br>自分のアーカイブのエール1枚をこのホロメンに送る。", //KEYWORD
		"◇<br>忘れてなんかやるもんか<br>30+<br>このホロメンにエールが2枚以上付いているなら、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD19-008", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD19/hSD19-008_R.png", //SRC
		"大空スバル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #トリ", //TAG
		"R", //RARE
		"ライブスタートデッキ 大空スバル", //PRODUCT
		"黄", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>萌え萌えギュン<br>20+<br>[コラボポジション限定]相手のステージに2ndホロメンがいるなら、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD19-009", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD19/hSD19-009_RR.png", //SRC
		"大空スバル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #トリ", //TAG
		"RR", //RARE
		"ライブスタートデッキ 大空スバル", //PRODUCT
		"黄", //COLOR
		"180", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"黄黄<br>ダンシング・プレアデス<br>80+白+30<br>自分のライフが2以下なら、このアーツ+10。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD19-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD19/hSD19-010_C.png", //SRC
		"ごきげんカレー", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"#食べ物", //TAG
		"C", //RARE
		"ライブスタートデッキ 大空スバル", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のホロメンのHP30回復。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-077", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-077_C.png", //SRC
		"レトロパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ 大空スバル", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のライフが3以下でなければ使えない。<br><br>自分のアーカイブのホロメン1枚を手札に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP02-084", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-084_U.png", //SRC
		"みっころね24", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ライブスタートデッキ 大空スバル", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを2枚引き、サイコロを1回振る:3か5か6の時、自分のデッキから、Debutホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。2か4の時、自分のデッキを1枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-017", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-017_C.png", //SRC
		"マネちゃん", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ 大空スバル", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに1枚以上なければ使えない。<br><br>自分の手札すべてをデッキに戻してシャッフルする。そして自分のデッキを5枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD01-019", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-019_C_02.png", //SRC
		"スゴイパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ 大空スバル", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のエール1枚をアーカイブしなければ使えない。<br><br>自分のデッキから、Buzz以外の[1stホロメンか2ndホロメン]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD14-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD14/hSD14-010_C.png", //SRC
		"holoAN", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"ライブスタートデッキ 大空スバル", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを3枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP01-028", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP01-028_C_02.png", //SRC
		"IRyS", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #歌", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"白", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>ハイRyS!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP02-018", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP02-018_C_02.png", //SRC
		"パヴォリア・レイネ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID2期生 #トリ #絵", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"緑", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>ペルハティアン!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP04-028", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP04-028_C_02.png", //SRC
		"セシリア・イマーグリーン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #語学", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"緑", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>正義の調べ<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-056", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP01-056_C_02.png", //SRC
		"鷹嶺ルイ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #トリ #お酒", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"赤", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>皆さん、待っ鷹ね?<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-062", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP01-062_C_02.png", //SRC
		"小鳥遊キアラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #トリ", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"赤", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>キッケリキー!<br>20+<br>自分の手札1枚をアーカイブできる:このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP03-037", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP03-037_C_02.png", //SRC
		"モココ・アビスガード", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ケモミミ", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"赤", //COLOR
		"80", //HP
		"Debut", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>フワワじゃないよ、モココだよ<br>20<br>このアーツは、自分のセンターホロメンが〈フワワ・アビスガード〉の時、エール1枚を必要とせずに使える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP03-040", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP03-040_C_02.png", //SRC
		"フワワ・アビスガード", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ケモミミ", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"青", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>チワワじゃないよ、フワワだよ<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP02-061", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP02-061_C_02.png", //SRC
		"一伊那尓栖", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #絵 #海", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"紫", //COLOR
		"140", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>WAH!<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP03-080", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP03-080_C_02.png", //SRC
		"音乃瀬奏", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #歌", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"黄", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>ドレミファソラシド~!<br>20", //ART1
		"◇◇◇<br>音楽家の卵! 音乃瀬~奏で~~~す!<br>50", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hSD11-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hSD11-007_C_02.png", //SRC
		"水宮枢", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"青", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>しゅぴしゅわー<br>20<br>相手のセンターホロメンを選ぶ。次の相手のターンが終了するまで、選んだホロメンのバトンタッチに必要な無色+1。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hSD14-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hSD14-010_C_02.png", //SRC
		"holoAN", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを3枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP08-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-001_OSR.png", //SRC
		"IRyS", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"白", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>ネフィリムの祝福<br>[ターンに1回]自分のステージのホロメン1人を選ぶ。このターンの間、選んだホロメンのアーツ+20。選んだホロメンに紫エールが付いているなら、かわりに、そのホロメンのアーツ+50。", //SKILL
		"[ホロパワー:-2]<br>HOPE and DESPAIR<br>[ゲームに1回]自分の〈IRyS〉全員のエール1枚につき、自分のデッキを1枚引く。その後、自分の〈IRyS〉全員の紫エール1枚につき、自分のデッキの上から1枚をホロパワーにする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-002_OSR.png", //SRC
		"セシリア・イマーグリーン", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"緑", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"Justiceの古代自動人形<br>自分の〈セシリア・イマーグリーン〉全員は、リセットステップでアクティブにならない。", //STAGESKILL
		"[ホロパワー:-2]<br>SPIN TO WIN!<br>[ターンに1回]自分のエールデッキの上から2枚を自分のお休みしている〈セシリア・イマーグリーン〉に割り振って送る。その後、この能力でエールを送られたホロメン全員をアクティブにする。", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-003", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-003_OSR.png", //SRC
		"FUWAMOCO", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"赤", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"準備は出来てるよね!<br>自分の[〈フワワ・アビスガード〉と〈モココ・アビスガード〉]に付いている赤エールすべては、青エールとしても扱う。", //STAGESKILL
		"[ホロパワー:-2]<br>みんなの笑顔はモココが守る!<br>[ターンに1回]自分のステージに赤エールがあるなら、自分のアーカイブの#Adventを持つホロメン1枚を手札に戻す。青エールがあるなら、自分のアーカイブのエール1枚を自分の#Adventを持つホロメンに送る。", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-004", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-004_OSR.png", //SRC
		"水宮枢", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"青", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-1]<br>すうだけ見てたらいいのにね<br>[ターンに1回]相手のセンターホロメンを選ぶ。次の相手のターンが終了するまで、選んだホロメンのバトンタッチに必要な無色+3。", //SKILL
		"[ホロパワー:-2]<br>いけいけどんどん!<br>[ゲームに1回]相手のバックホロメン1人に、相手のセンターホロメンが受けているダメージと同じ数値の特殊ダメージを与える。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-005", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-005_OSR.png", //SRC
		"鷹嶺ルイ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"紫", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"もう金曜だねルイ姉<br>自分のターンが終了する時、自分のセンターホロメンが〈鷹嶺ルイ〉で、自分のコラボホロメンがいるなら、手札が4枚になるまで、自分のデッキを引く。", //STAGESKILL
		"[ホロパワー:-2]<br>ホイサホイサ<br>[ターンに1回]自分の手札2枚をアーカイブする。この能力で2枚アーカイブしたなら、相手のDebut以外の[センターホロメンとコラボホロメン]に特殊ダメージ50を与える。", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-006", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-006_OSR.png", //SRC
		"一伊那尓栖", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"紫", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"WORLD DOMINATION<br>相手のステージのホロメン全員が、相手の推しホロメンと異なる色を持つなら、自分の〈一伊那尓栖〉全員のアーツは、エールを必要とせずに使える。", //STAGESKILL
		"[ホロパワー:-X]<br>Ina'nisの色彩<br>[ターンに1回]この能力でアーカイブしたホロパワー1枚につき、相手のステージのホロメン1人を選ぶ。このターンの間、選んだホロメンは、すべての色を持つホロメンとして扱う。", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-007_OSR.png", //SRC
		"音乃瀬奏", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"黄", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>奏でるメロディー<br>[ターンに1回]自分のターンが終了する時、このターンに自分の〈音乃瀬奏〉がセンターポジションでアーツを使っていたなら使える:自分のセンターホロメンと自分の#ReGLOSSを持つバックホロメン1人を交代させる。", //SKILL
		"[ホロパワー:-1]<br>ぱちぱちありがとう!<br>[ゲームに1回]自分のエールデッキの上から3枚を自分のセンターホロメンの〈音乃瀬奏〉に送る。このターンが終了する時、自分のステージのエール3枚をアーカイブする。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-008", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-008_C.png", //SRC
		"IRyS", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #歌", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"白", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>Promise of Spring<br>自分が後攻で最初のターンなら、自分のステージの#Promiseを持つホロメン1人を選ぶ。このターンの間、選んだホロメンのアーツ+30。さらに、自分のステージに紫エールがあるなら、自分のデッキを1枚引く。", //KEYWORD
		"◇<br>芽吹く春<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-009", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-009_U.png", //SRC
		"IRyS", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #歌", //TAG
		"U", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"白", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>分かり合える日が来るかもね<br>自分のホロパワーを見る。その中からサポートカード1枚を公開し、手札に加える。そしてホロパワーをシャッフルする。手札に加えたなら、自分のデッキの上から1枚をホロパワーにする。", //KEYWORD
		"◇<br>あたしはもっと深いところを見てるの<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-010_C.png", //SRC
		"IRyS", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #歌", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"白", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>Race with Me!!<br>自分のデッキから、[〈Bloom&Gloom〉か〈GuyRyS〉]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>I am Lightning Speed<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-011", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-011_C.png", //SRC
		"IRyS", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #歌", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"白", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>The Hot Pink One<br>このホロメンに白エールが付いているなら、自分のデッキを1枚引く。", //KEYWORD
		"◇<br>Hot Ending<br>30<br>このホロメンに紫エールが付いているなら、自分のデッキを1枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-012", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-012_R.png", //SRC
		"IRyS", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #歌", //TAG
		"R", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"白", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>希望が照らす轍<br>自分のステージのエール1枚をエールデッキの下に戻せる:自分のエールデッキの上から1枚を自分の〈IRyS〉に送る。", //KEYWORD
		"白◇<br>片や天使 片や悪魔<br>50<br>このホロメンに紫エールが付いているなら、相手のセンターホロメンに特殊ダメージ20を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-013", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-013_U.png", //SRC
		"IRyS", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #歌", //TAG
		"U", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"白", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>勝利のティータイム<br>このホロメンが相手のホロメンをダウンさせた時、自分のデッキの上から1枚をホロパワーにする。", //KEYWORD
		"白◇<br>萌え萌えキュンしちゃった?<br>70+紫+50<br>このホロメンに紫エールが付いているなら、このアーツ+50。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-014", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-014_RR.png", //SRC
		"IRyS", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #歌", //TAG
		"RR", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"白", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>絶望に残った光<br>相手のセンターホロメンに特殊ダメージ30を与える。さらに、このホロメンに紫エールが付いているなら、相手のコラボホロメンに特殊ダメージ30を与える。", //KEYWORD
		"白◇◇<br>プリズマティック・アンセム<br>130+赤+50<br>このターンの間、このホロメンの紫エール1枚につき、自分のステージのホロメン全員のアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-015", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-015_C.png", //SRC
		"ときのそら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"白", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>私に勝てるかな?<br>このホロメンが相手のホロメンから受けるアーツダメージ-10。", //KEYWORD
		"◇<br>ナインダーツ<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-016", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-016_U.png", //SRC
		"ときのそら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"U", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"白", //COLOR
		"180", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>Stairway to the Stars<br>30<br>自分のステージに〈ときのそら〉が3人以上いるなら、自分のデッキを1枚引く。", //ART1
		"白◇◇<br>あの時の空へ…<br>90", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-017", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-017_R.png", //SRC
		"ときのそら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"R", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"白", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>「ヴァ!」<br>自分のデッキから、〈あん肝〉1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"白◇<br>みんな、ぬんぬん進んでいこーう<br>40+<br>自分のステージに#0期生を持つ2ndホロメンがいるなら、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-018", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-018_RR.png", //SRC
		"ときのそら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"RR", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"白", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>アイドルになりたいわたし<br>[センターポジション・コラボポジション限定]自分のデッキを2枚引く。", //KEYWORD
		"白◇◇◇<br>盛り上がってくれたらうれしいな!<br>150赤+50<br>自分の推しホロメンが〈ときのそら〉なら、自分のステージの他の〈ときのそら〉1人を選ぶ。このターンの間、選んだホロメンのアーツは、相手の2ndのバックホロメンも対象にできる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-019", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-019_U.png", //SRC
		"ラオーラ・パンテーラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #ケモミミ #絵", //TAG
		"U", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"白", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>ボナペティート -楽しい食事-<br>■このホロメンに〈Chattino〉が付いていないなら、このホロメンのアーツに必要な白-1。<br>■このホロメンに〈Chattino〉が付いているなら、このホロメンのHP+30。", //KEYWORD
		"白<br>この幸せをシェアしよう<br>10<br>このホロメンに〈Chattino〉が付いていないなら、自分のデッキから、〈Chattino〉1枚をこのホロメンに付ける。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-020", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-020_R.png", //SRC
		"響咲リオナ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"R", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"白", //COLOR
		"180", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>セクシーダンスクィーン<br>自分のデッキの上から1~2枚をアーカイブできる:アーカイブしたカード1枚につき、自分のデッキを1枚引く。", //KEYWORD
		"白◇<br>挑戦のまなざし<br>110+赤+50<br>このターンに自分のデッキからカードを3枚以上アーカイブしていたなら、このアーツ+40。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-021", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-021_C.png", //SRC
		"セシリア・イマーグリーン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #語学", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"緑", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>Automaton，Roll Out!<br>自分が後攻で最初のターンなら、自分のデッキから、〈Otomo〉2枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>祝祭を響かせよう<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-022", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-022_U.png", //SRC
		"セシリア・イマーグリーン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #語学", //TAG
		"U", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"緑", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>エスケープメント<br>このホロメンがバトンタッチしてバックポジションに移動した時、このホロメンをお休みさせる。", //KEYWORD
		"◇<br>エレガントに行くのです<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-023", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-023_C.png", //SRC
		"セシリア・イマーグリーン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #語学", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"緑", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>一緒に居てくれる時間<br>このホロメンをお休みさせることができる。その後、自分のお休みしている#Justiceを持つホロメンが2人以上いるなら、自分のホロメン1人のHP50回復。", //KEYWORD
		"緑<br>とってもとっても特別!<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-024", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-024_C.png", //SRC
		"セシリア・イマーグリーン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #語学", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"緑", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>グーテ・ライゼ -良き旅を-<br>[センターポジション・コラボポジション限定]相手のメインステップの間、自分のお休みしている〈セシリア・イマーグリーン〉全員のHPは相手の能力で減らず、変動しない。", //KEYWORD
		"緑<br>風の赴くままに<br>60<br>このホロメンをお休みさせる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-025", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-025_R.png", //SRC
		"セシリア・イマーグリーン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #語学", //TAG
		"R", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"緑", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>喫茶の時間<br>自分のお休みしている#Justiceを持つホロメンが2人以上いるなら、このターンの間、自分のステージのホロメン全員のアーツ+20。", //KEYWORD
		"◇<br>休憩も大事でしょ?<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-026", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-026_U.png", //SRC
		"セシリア・イマーグリーン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #語学", //TAG
		"U", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"緑", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>機巧のシュトライヒ<br>自分のお休みしている#Justiceを持つホロメンが2人以上いるなら、このターンの間、このホロメンのアーツ+50。", //KEYWORD
		"緑◇<br>奏楽のヴィンデ<br>90青+50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-027", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-027_RR.png", //SRC
		"セシリア・イマーグリーン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #語学", //TAG
		"RR", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"緑", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>絡繰のラプソディー<br>自分のお休みしている#Justiceを持つホロメン1人につき、自分のアーカイブのエール1枚をこのホロメンに送る。", //KEYWORD
		"緑◇◇◇<br>翠嵐のシュトルム<br>200黄+50<br>自分のお休みしている#Justiceを持つホロメン1人につき、自分のデッキを1枚引く。その後、このホロメンをお休みさせる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-028", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-028_R.png", //SRC
		"アキ・ローゼンタール", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #ハーフエルフ #お酒 #サマー", //TAG
		"R", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"緑", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ホロナツ大盛りパフェ<br>自分のツールが付いている〈アキ・ローゼンタール〉1人を選ぶ。このターンの間、選んだホロメンのアーツ+20。選んだホロメンがBuzzホロメンか2ndホロメンなら、かわりに、そのホロメンのアーツ+50。", //KEYWORD
		"緑◇<br>一口食べる?<br>50<br>自分のツールが付いているホロメン1人のHP30回復。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-029", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-029_U.png", //SRC
		"風真いろは", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX", //TAG
		"U", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"緑", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>Secret Love -Iroha-<br>[コラボポジション限定][ターンに1回]相手のターンで、自分の#秘密結社holoXを持つセンターホロメンがアーツダメージを受けた時、自分のデッキの上から1枚をホロパワーにする。", //KEYWORD
		"緑<br>極秘任務遂行中でござる<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-030", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-030_C.png", //SRC
		"パヴォリア・レイネ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID2期生 #トリ #絵", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"緑", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>一歩ずつ<br>自分の手札の#ID2期生を持つホロメン1枚をアーカイブできる:自分のエールデッキの上から1枚を自分のバックホロメンに送る。", //KEYWORD
		"◇<br>以後 お見知りおきを…<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-031", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-031_R.png", //SRC
		"パヴォリア・レイネ", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#ID #ID2期生 #トリ #絵", //TAG
		"R", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"緑", //COLOR
		"250", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>SPY-C1000<br>[センターポジション・コラボポジション限定][ターンに1回]自分のターンで、自分のエールがアーカイブに置かれた時、自分のデッキを1枚引く。", //KEYWORD
		"緑◇<br>GWS+<br>60<br>自分のエールデッキの上から1枚をアーカイブする。その後、自分のステージのエール1色につき、自分のホロメン1人のHP10回復。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP08-032", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-032_U.png", //SRC
		"パヴォリア・レイネ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID2期生 #トリ #絵", //TAG
		"U", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"緑", //COLOR
		"180", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>新しい旅へ<br>自分のステージの2ndホロメンの[〈クレイジー・オリー〉か〈アーニャ・メルフィッサ〉]1人を選ぶ。このターンの間、選んだホロメンのアーツ+70。", //KEYWORD
		"◇◇<br>ストラクチュラル・カラー<br>80+青+50<br>自分の〈パヴォリア・レイネ〉以外の#ID2期生を持つホロメンに紫エールか黄エールが付いているなら、このアーツ+70。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-033", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-033_RR.png", //SRC
		"パヴォリア・レイネ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID2期生 #トリ #絵", //TAG
		"RR", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"緑", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>監視者の眼差し<br>自分のエールデッキから、エール1枚を自分の#IDを持つホロメンに送る。そしてエールデッキをシャッフルする。", //KEYWORD
		"緑◇◇<br>ノックアウト・ツイスト<br>140青+50<br>自分のアーカイブのエール1~2枚を自分の〈パヴォリア・レイネ〉1人に送る。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-034", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-034_C.png", //SRC
		"モココ・アビスガード", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ケモミミ", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"赤", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>FUWAMOCOを信じて!<br>自分が後攻で最初のターンなら、自分のデッキから、Debutホロメンの[〈フワワ・アビスガード〉と〈モココ・アビスガード〉]1枚ずつをステージに出す。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>あなたのもこもこなモココ<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-035", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-035_U.png", //SRC
		"モココ・アビスガード", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ケモミミ", //TAG
		"U", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"赤", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"赤<br>やったぁ大勝ちだ!!<br>10+<br>このホロメンに青エールが付いているなら、このアーツ+30。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-036", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-036_C.png", //SRC
		"モココ・アビスガード", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ケモミミ", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"赤", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ドキドキDoggy -Mococo-<br>自分のデッキから、[〈ペロ〉か〈Ruffians〉か〈いたずらなRuffians〉]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>ふたりは“BAU” DOL☆★<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-037", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-037_R.png", //SRC
		"モココ・アビスガード", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ケモミミ", //TAG
		"R", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"赤", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>トゥインクル・アイドル<br>自分のステージに〈フワワ・アビスガード〉がいるなら、相手のセンターホロメンかコラボホロメンに特殊ダメージ20を与える。", //KEYWORD
		"赤赤<br>がんBAUるねー!<br>30<br>このホロメンに青エールが2枚以上付いているなら、自分のエールデッキの上から1枚を自分の〈フワワ・アビスガード〉に送る。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-038", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-038_R.png", //SRC
		"モココ・アビスガード", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ケモミミ", //TAG
		"R", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"赤", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>魔法の武器だもん!<br>自分の推しホロメンが青の〈FUWAMOCO〉なら、自分のアーカイブの#Adventを持つホロメン1枚を手札に戻す。", //KEYWORD
		"◇◇<br>勝つのはモココだよ!<br>100緑+50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-039", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-039_RR.png", //SRC
		"モココ・アビスガード", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ケモミミ", //TAG
		"RR", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"赤", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>深淵からの信頼<br>自分のステージに青エールが6枚以上あるなら、自分のお休みしている〈フワワ・アビスガード〉1人をアクティブにする。", //KEYWORD
		"赤赤赤<br>もこもこバウンティハンター<br>90+紫+50<br>このホロメンの青エール1枚につき、このアーツ+20。その後、このホロメンの青エールを好きな枚数選び、自分の〈フワワ・アビスガード〉1人に付け替える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-040", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-040_R.png", //SRC
		"百鬼あやめ", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #シューター", //TAG
		"R", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"赤", //COLOR
		"220", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>桜の気配に誘われて<br>このホロメンに〈鬼神刀「阿修羅」〉が付いていて、相手のコラボホロメンがいないなら、相手は、自身のバックホロメン1人をコラボポジションに移動させる(移動はコラボとしては扱わない)。", //KEYWORD
		"赤◇<br>お花見デート<br>30+<br>自分のアーカイブの赤エール1枚につき、このアーツ+10。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP08-041", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-041_C.png", //SRC
		"小鳥遊キアラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #トリ", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"赤", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>不死鳥式エアロビ<br>相手のターンで、このホロメンがダウンした時、このホロメンをアーカイブするかわりに手札に戻せる。", //KEYWORD
		"◇<br>\"熱狂的な夜\"は実在する!!!<br>20<br>自分のデッキの上から1枚をアーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-042", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-042_U.png", //SRC
		"小鳥遊キアラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #トリ", //TAG
		"U", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"赤", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>グーテンモルゲン -穏やかな朝-<br>自分の手札1~3枚をアーカイブできる:自分のステージのホロメン1人を選ぶ。この能力でアーカイブしたカード1枚につき、このターンの間、選んだホロメンのアーツ+10。", //KEYWORD
		"赤<br>キワワとチョンカーズ&スムージー<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-043", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-043_R.png", //SRC
		"小鳥遊キアラ", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #トリ", //TAG
		"R", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"赤", //COLOR
		"240", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>火ノ鳥剣舞<br>自分のアーカイブにホロメンが10枚以上あるなら、このターンの間、このホロメンのアーツに必要な赤-2。", //KEYWORD
		"赤赤<br>生き抜く覚悟<br>50<br>自分のステージのホロメン全員が#Mythを持つホロメンなら、自分のデッキの上から1枚をホロパワーにする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP08-044", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-044_RR.png", //SRC
		"小鳥遊キアラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #トリ", //TAG
		"RR", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"赤", //COLOR
		"170", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>光、再び灯りて<br>自分のメインステップで、自分のアーカイブにホロメンが10枚以上あるなら、自分のホロメンを、アーカイブのこのホロメンを使ってBloomできる(この能力は、アーカイブにある時のみ使える)。", //KEYWORD
		"赤赤<br>不敵なるファイヤーフォーゲル<br>100紫+50<br>自分のデッキの上から1~3枚をアーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-045", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-045_R.png", //SRC
		"ハコス・ベールズ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #ケモミミ", //TAG
		"R", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"赤", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>今年は豊作になりそうやねん!<br>このターンの間、自分の推しホロメンの〈ハコス・ベールズ〉と自分のステージの〈ハコス・ベールズ〉の能力でサイコロを振る時、そのサイコロの目の数すべてを倍の数として扱う。", //KEYWORD
		"赤<br>ボクはボクらしく生きたい。<br>50+緑+50<br>自分のステージのホロメン1人を選び、サイコロを1回振る。出た目の数1につき、このターンの間、選んだホロメンのアーツ+10。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-046", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-046_R.png", //SRC
		"エリザベス・ローズ・ブラッドフレイム", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice #歌", //TAG
		"R", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"赤", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>マジェスティック・デヴォーション<br>[コラボポジション限定]相手のターンで、このホロメン以外の自分の#Justiceを持つホロメンがダウンした時、自分のデッキから、2ndホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"赤<br>スイートトゥース<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-047", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-047_C.png", //SRC
		"水宮枢", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"青", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>はい、天才!<br>自分が後攻で最初のターンなら、自分のデッキを1枚引き、相手のセンターホロメンのバトンタッチに必要な無色1つにつき、自分のデッキを1枚引く。", //KEYWORD
		"青<br>すうの充電たりてる?<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-048", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-048_U.png", //SRC
		"水宮枢", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"U", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"青", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>けはいあり183cm<br>自分のステージのエール1枚をアーカイブできる:自分のデッキから、〈けはい〉1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>つよい。でかい。大きい。<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-049", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-049_C.png", //SRC
		"水宮枢", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"青", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>君との電話ひとりじめ<br>[コラボポジション限定]自分の#FLOW GLOWを持つセンターホロメンがいるなら、相手のホロメンのアーツは、自分のコラボホロメンしか対象にできない。ただし、特殊ダメージは除く。", //KEYWORD
		"青◇<br>君さえよかったらもっとはなそ<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-050", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-050_C.png", //SRC
		"水宮枢", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"青", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>君に任せちゃおうかな?<br>相手のターンで、このホロメンがダウンした時、自分のエールデッキの上から1枚を自分のバックホロメンに送る。", //KEYWORD
		"青<br>雪だるまつくろっ<br>20<br>自分のアーカイブのエール1枚を自分のホロメンに送る。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-051", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-051_R.png", //SRC
		"水宮枢", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"R", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"青", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>愛のエゴサ<br>[センターポジション限定]自分の〈水宮枢〉がコラボした時、相手のセンターホロメンを選ぶ。次の相手のターンが終了するまで、選んだホロメンのバトンタッチに必要な無色+1。", //KEYWORD
		"青◇<br>8時間35分<br>40<br>自分のエールデッキの上から1枚を自分の〈水宮枢〉に送る。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-052", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-052_U.png", //SRC
		"水宮枢", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"U", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"青", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"青<br>元気の出るグミ<br>70赤+50<br>相手のセンターホロメンのバトンタッチに必要な無色が5つ以上なら、自分のエールデッキの上から1枚を自分の〈水宮枢〉に送る。", //ART1
		"青◇◇◇<br>グミうまい<br>180赤+50", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-053", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-053_RR.png", //SRC
		"水宮枢", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"RR", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"青", //COLOR
		"160", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>しゅぴしゅわ~~っ!!!!<br>[センターポジション限定]相手のセンターホロメンのバトンタッチに必要な無色が5つ以上なら、相手のセンターホロメンのアーツに必要な無色+2。", //KEYWORD
		"青青◇<br>届け、この愛<br>50白+50<br>相手のセンターホロメンのバトンタッチに必要な無色が5つ以上なら、相手のDebut以外のホロメン1人に特殊ダメージ100を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-054", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-054_R.png", //SRC
		"ムーナ・ホシノヴァ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #歌", //TAG
		"R", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"青", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>この絆が私達!<br>自分の推しホロメンの色が緑か青か黄なら、自分のアーカイブの青エールを自分の#ID1期生を持つホロメン1~3人に1枚ずつ送る。", //KEYWORD
		"◇◇◇<br>ひとりじゃない、今は共に<br>130赤+50<br>このホロメンに付いているエール3枚をアーカイブできる:自分のデッキを3枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-055", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-055_C.png", //SRC
		"フワワ・アビスガード", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ケモミミ", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"青", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>FUWAMOCOとなら大丈夫<br>自分のアーカイブのエール1枚を自分の#Adventを持つホロメンに送る。", //KEYWORD
		"青<br>あなたのふわふわなフワワ<br>20<br>このホロメンに赤エールが付いているなら、自分のデッキを1枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-056", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-056_U.png", //SRC
		"フワワ・アビスガード", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ケモミミ", //TAG
		"U", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"青", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ドキドキDoggy -Fuwawa-<br>自分のデッキから、1stホロメンの〈モココ・アビスガード〉1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>思いっきりやってくるよ!<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-057", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-057_R.png", //SRC
		"フワワ・アビスガード", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ケモミミ", //TAG
		"R", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"青", //COLOR
		"180", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>木漏れ日のブランコ<br>自分のステージのエールを好きな枚数選び、自分の〈モココ・アビスガード〉1人に付け替えられる。その後、自分のステージにエールが8枚以上あるなら、このターンの間、このホロメンのアーツ+40。", //KEYWORD
		"青<br>寄り添うふたり<br>30+<br>このホロメンに赤エールが付いているなら、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-058", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-058_R.png", //SRC
		"フワワ・アビスガード", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ケモミミ", //TAG
		"R", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"青", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"青◇<br>勝てるわけないでしょ!<br>100白+50<br>自分のアーカイブの青エール1~2枚を選び、自分の#Adventを持つホロメンに割り振って送る。", //ART1
		"青青◇◇<br>今度はこっちの番だよ!<br>160白+50<br>自分の推しホロメンが青の〈FUWAMOCO〉なら、このホロメンのエール2枚をアーカイブできる:相手のDebut以外のホロメン1人に特殊ダメージ50を与える。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-059", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-059_RR.png", //SRC
		"フワワ・アビスガード", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ケモミミ", //TAG
		"RR", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"青", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>深淵からの愛情<br>自分のステージに赤エールが6枚以上あるなら、このホロメンのアーツは、相手のDebut以外のバックホロメンも対象にできる。", //KEYWORD
		"青青青<br>ふわふわバウンダリースパナー<br>80+白+50<br>このターンに自分の〈モココ・アビスガード〉がアーツを使っていたなら、このアーツ+50。その後、このホロメンの赤エールを好きな枚数選び、自分の〈モココ・アビスガード〉1人に付け替える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-060", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-060_R.png", //SRC
		"FUWAMOCO", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ケモミミ", //TAG
		"R", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"青赤", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>“BAU” DOL♡<br>[コラボポジション限定]自分の推しスキル「モコちゃん!」の[ホロパワー:-3]を[ホロパワー:-2]に変更する。", //KEYWORD
		"◇◇<br>いっしょういっしょ♡<br>50<br>自分の推しホロメンが青の〈FUWAMOCO〉なら、自分のデッキの上から1枚をホロパワーにする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンは〈フワワ・アビスガード〉〈モココ・アビスガード〉としても扱う", //EXTRA
		"" //BAN
		],
	[
		"hBP08-061", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-061_C.png", //SRC
		"鷹嶺ルイ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #トリ #お酒", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"紫", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>秘密結社のおもてなし<br>自分が後攻で最初のターンで、自分の推しホロメンが〈鷹嶺ルイ〉なら、相手は、自身のホロパワーの上から1枚を手札に加える。", //KEYWORD
		"◇<br>holoX Coffeeをどうぞ<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-062", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-062_U.png", //SRC
		"鷹嶺ルイ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #トリ #お酒", //TAG
		"U", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"紫", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ダウンさせられる覚悟<br>自分の手札1枚をアーカイブできる:自分のデッキから、エクストラ「このホロメンはデッキに何枚でも入れられる」を持つDebutホロメン1枚をステージに出す。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>ダウンさせる意志<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-063", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-063_C.png", //SRC
		"鷹嶺ルイ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #トリ #お酒", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"紫", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ホロックス・ディール<br>自分のデッキの上から3枚を見る。その中から、#秘密結社holoXを持つホロメン1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //KEYWORD
		"紫<br>どう似合ってる???<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-064", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-064_C.png", //SRC
		"鷹嶺ルイ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #トリ #お酒", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"紫", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>荒事上等<br>自分の手札1枚をアーカイブできる:相手のセンターホロメンかコラボホロメンに特殊ダメージ30を与える。", //KEYWORD
		"◇<br>眠らない街の仕事屋<br>20<br>自分のデッキから、〈ルイ友〉1枚を自分のホロメンに付ける。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-065", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-065_R.png", //SRC
		"鷹嶺ルイ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #トリ #お酒", //TAG
		"R", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"紫", //COLOR
		"180", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>大穴きちゃーーー!<br>[センターポジション限定]自分の手札1枚をアーカイブできる:サイコロを1回振る。1なら、自分のデッキを3枚引く。1以外なら、自分のデッキを1枚引く。", //KEYWORD
		"紫紫<br>差していくよ!<br>50+<br>自分の手札が2枚以下なら、このアーツ+30。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-066", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-066_U.png", //SRC
		"鷹嶺ルイ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #トリ #お酒", //TAG
		"U", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"紫", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>そんなに顔赤い?<br>自分のアーカイブのサポートカード1枚をデッキの上に戻せる。", //KEYWORD
		"◇<br>酔い、覚ましていこ?<br>60+黄+50<br>自分の手札1~2枚をアーカイブできる:アーカイブしたカード1枚につき、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-067", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-067_RR.png", //SRC
		"鷹嶺ルイ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #トリ #お酒", //TAG
		"RR", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"紫", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ヴァイオレットドミネーション<br>[センターポジション限定]自分の手札2枚をアーカイブできる:相手のステージのエール1枚を、相手のホロメンに付け替える。", //KEYWORD
		"紫紫紫<br>逆転の一手<br>130+緑+50<br>自分の手札が2枚以下なら、このアーツ+50。自分の手札が0枚なら、かわりに、このアーツ+70。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-068", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-068_C.png", //SRC
		"一伊那尓栖", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #絵 #海", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"紫", //COLOR
		"140", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>きタコれ!<br>自分が後攻で最初のターンなら、このターンの間、相手のステージのホロメン全員は、すべての色を持つホロメンとして扱う。", //KEYWORD
		"紫<br>引きこもり娘は外出の夢を見た<br>10<br>相手の推しホロメンと異なる色を持つ相手のセンターホロメンとコラボホロメンに特殊ダメージ20を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-069", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-069_U.png", //SRC
		"一伊那尓栖", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #絵 #海", //TAG
		"U", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"紫", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>夏の訪れ<br>自分のステージに#絵を持つホロメンが3人以上いるなら、自分のデッキを1枚引く。", //KEYWORD
		"◇<br>うまくいったでしょ、もっといけるよ<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-070", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-070_C.png", //SRC
		"一伊那尓栖", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #絵 #海", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"紫", //COLOR
		"180", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>イナ・イマジネーション<br>自分のデッキから、〈Takodachi〉1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"紫<br>私の生涯の友人<br>30<br>相手の推しホロメンと異なる色を持つ相手のステージのホロメン1人につき、自分の#Mythを持つホロメン1人のHP10回復。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-071", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-071_C.png", //SRC
		"一伊那尓栖", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #絵 #海", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"紫", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>TOMORROW!?<br>相手の推しホロメンと異なる色を持つ相手のホロメン1人に特殊ダメージ20を与える。", //KEYWORD
		"◇◇<br>Bonk!<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-072", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-072_R.png", //SRC
		"一伊那尓栖", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #絵 #海 #サマー", //TAG
		"R", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"紫", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>Natsu Ina!!<br>自分のアーカイブに#Mythを持つホロメンが8枚以上あるなら、自分のアーカイブの#Mythを持つホロメン1枚を手札に戻す。自分のブルームエフェクト「Natsu Ina!!」はターンに1回しか使えない。", //KEYWORD
		"紫<br>マルチカラー・スケッチ<br>30+<br>相手の推しホロメンと異なる色を持つ相手のステージのホロメン1人につき、このアーツ+10。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-073", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-073_U.png", //SRC
		"一伊那尓栖", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #絵 #海", //TAG
		"U", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"紫", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>お行儀よくしてね?<br>相手のステージのホロメン2人を選ぶ。このターンの間、選んだホロメンは、すべての色を持つホロメンとして扱う。", //KEYWORD
		"◇◇<br>おやつのクッキー抜きだよ!<br>90青+50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-074", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-074_RR.png", //SRC
		"一伊那尓栖", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #絵 #海", //TAG
		"RR", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"紫", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>目覚めよ、赤き眼の黒龍<br>[センターポジション限定]相手の推しホロメンと異なる色を持つ相手のステージのホロメン1人につき、自分のデッキを1枚引く。", //KEYWORD
		"◇◇◇<br>ネクロ・エリミネーション!!<br>110黄+50<br>自分の手札1~3枚をアーカイブできる:この能力でアーカイブしたカード1枚につき、相手のホロメン1人を選ぶ。このターンの間、選んだホロメンは、すべての色を持つホロメンとして扱う。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-075", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-075_R.png", //SRC
		"ロボ子さん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #シューター", //TAG
		"R", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"紫", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ロボ子さん↔ろぼさー<br>自分のデッキから、〈ろぼさー〉1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"紫紫<br>一緒に外に行こうよ<br>110+黄+50<br>このホロメンに付いている〈ろぼさー〉1枚につき、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-076", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-076_R.png", //SRC
		"癒月ちょこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #料理", //TAG
		"R", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"紫", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>おいしいごはんの夢<br>自分のデッキの上から3枚を見る。その中から、[#料理を持つホロメンと#食べ物を持つイベント]1枚ずつを公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //KEYWORD
		"紫◇◇<br>ごはんをいっぱい食べたあとには……<br>120青+50<br>自分のアーカイブに#食べ物を持つイベントが3枚以上あるなら、このホロメンのHP100回復。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-077", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-077_C.png", //SRC
		"音乃瀬奏", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #歌", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"黄", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>歌ってみた、聴いてください<br>自分が後攻で最初のターンなら、自分のデッキから、[1stホロメンの〈音乃瀬奏〉と〈リコーダー〉]1枚ずつを公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>奏スタンバイ<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-078", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-078_U.png", //SRC
		"音乃瀬奏", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #歌", //TAG
		"U", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"黄", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>楽しい月曜日だよー!!!!!!!!<br>自分のステージの#歌を持つ2ndホロメン1人を選ぶ。このターンの間、選んだホロメンのアーツ+20。", //KEYWORD
		"◇<br>れろれろれろれろ<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-079", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-079_C.png", //SRC
		"音乃瀬奏", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #歌", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"黄", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>黎明の歌姫<br>自分のステージに#ReGLOSSを持つ2ndホロメンがいるなら、このホロメンのHP+50。", //KEYWORD
		"◇<br>清廉なる歌声<br>10<br>自分のアーカイブのエール1枚を自分の#ReGLOSSを持つセンターホロメンに送れる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-080", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-080_C.png", //SRC
		"音乃瀬奏", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #歌", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"黄", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ファイティングエール<br>自分のステージのエールの枚数が相手より多いなら、自分のデッキから、#ReGLOSSを持つDebutホロメン1枚をステージに出せる。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>奏ストラクション<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-081", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-081_R.png", //SRC
		"音乃瀬奏", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #歌", //TAG
		"R", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"黄", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>音の饗宴<br>自分のアーカイブのエール1枚を自分のセンターホロメンの〈音乃瀬奏〉に送る。", //KEYWORD
		"黄◇<br>今年も伸び盛り<br>40+<br>[センターポジション限定]自分のステージのエールの枚数が相手より1枚多いなら、このアーツ+20。エールが2枚以上多いなら、かわりに、このアーツ+40。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-082", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-082_U.png", //SRC
		"音乃瀬奏", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #歌", //TAG
		"U", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"黄", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>めでたい日なのに……<br>自分のステージのエールの枚数が相手より多いなら、このターンの間、このホロメンのアーツ+40。", //KEYWORD
		"黄◇<br>涙が止まらないよ~<br>100白+50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-083", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-083_RR.png", //SRC
		"音乃瀬奏", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #歌", //TAG
		"RR", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"黄", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>テンション超アップ!<br>自分のステージのエールの枚数が相手以下なら、自分のアーカイブのエール1~2枚をこのホロメンに送る。", //KEYWORD
		"黄黄◇<br>奏オンステージ<br>120+青+50<br>自分のステージのエールの枚数が相手より多いなら、多い枚数1枚につき、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-084", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-084_R.png", //SRC
		"夏色まつり", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #シューター", //TAG
		"R", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"黄", //COLOR
		"190", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>優雅なてぃーたいむ!<br>自分のライフが3以下なら、このターンの間、自分のステージの#1期生を持つホロメン全員のアーツ+20。", //KEYWORD
		"◇<br>まちゅだってお姫さま♡<br>30+<br>自分のステージに#1期生を持つ2ndホロメンがいるなら、このアーツ+30。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-085", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-085_C.png", //SRC
		"不知火フレア", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ハーフエルフ", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"黄", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>手、繋いでいると温かいね<br>自分の手札1枚をアーカイブできる:自分のアーカイブの[Debutホロメンか1stホロメンかSpotホロメン]1枚を手札に戻す。", //KEYWORD
		"◇<br>テレ隠しが下手ですな~<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-086", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-086_U.png", //SRC
		"不知火フレア", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ハーフエルフ", //TAG
		"U", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"黄", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>俺のイナー!<br>自分のエールデッキの上から1枚を自分の[〈不知火フレア〉か#ENを持つホロメン]に送れる。", //KEYWORD
		"◇<br>最高のともだち<br>20+<br>自分のセンターホロメンが2ndホロメンなら、このアーツ+30。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-087", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-087_R.png", //SRC
		"不知火フレア", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ハーフエルフ", //TAG
		"R", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"黄", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ドリーミングエール<br>自分のアーカイブのエール1~2枚を自分のセンターホロメンの[〈不知火フレア〉か#ENを持つホロメン]に送れる。", //KEYWORD
		"◇◇<br>夢から醒めたら<br>90青+50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-088", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-088_RR.png", //SRC
		"不知火フレア", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ハーフエルフ", //TAG
		"RR", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"黄", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>メロゥ・フラワリー<br>[ターンに1回]自分のターンで、このホロメンがコラボポジションに移動した時、相手のセンターホロメンとコラボホロメンに特殊ダメージ20を与える。", //KEYWORD
		"黄黄◇<br>リレーションファンタジー<br>140+白+50<br>[コラボポジション限定]自分のセンターホロメンが#3期生を持つホロメンなら、このアーツ+30。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-089", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-089_R.png", //SRC
		"ジジ・ムリン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Justice", //TAG
		"R", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"黄", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ラピッドファイア・ウィット<br>このホロメンに重なっているホロメン1枚をアーカイブできる:自分のデッキから、〈Popo〉1枚を自分のホロメンに付ける。そしてデッキをシャッフルする。", //KEYWORD
		"黄<br>アイアムアゲーマー<br>30<br>自分のアーカイブのエール1枚を自分の#Justiceを持つホロメンに送る。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-090", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-090_C.png", //SRC
		"エレガントパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のアーカイブの[マスコットとファン]合計1~3枚をデッキに戻してシャッフルする。その後、自分のデッキを2枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP08-091", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-091_U.png", //SRC
		"クリエイターパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキから、エクストラ「このホロメンはデッキに何枚でも入れられる」を持つDebutホロメン1枚をステージに出す。そしてデッキをシャッフルする。その後、自分のアーカイブのDebutホロメン1枚をステージに出す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-092", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-092_U.png", //SRC
		"思い出のドーナツショップ", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキから、[〈フワワ・アビスガード〉と〈モココ・アビスガード〉]1枚ずつを公開し、手札に加える。そしてデッキをシャッフルする。その後、自分のライフが相手より少ないなら、相手のホロメン1人に特殊ダメージ20を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP08-093", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-093_U.png", //SRC
		"ちょこのなすユッケ", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"#食べ物", //TAG
		"U", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のステージのホロメン全員が〈癒月ちょこ〉で、自分のライフが3以下でなければ使えない。<br><br>このターンの間、自分のステージの[Debutホロメンと1stホロメン]全員のアーツ+20。その後、自分のステージの2ndホロメン全員のアーツ+60。<br><br>自分の〈ちょこのなすユッケ〉はターンに1回しか使えない。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-094", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-094_U.png", //SRC
		"パパは仕事を辞める", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のコラボホロメンがいる時にしか使えない。<br><br>自分のセンターホロメンを選ぶ。次の相手のターンの間、選んだホロメンがセンターポジションで最初に受けるアーツダメージ-300。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP08-095", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-095_C.png", //SRC
		"破滅の呪文", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のステージのホロメン全員が#ENを持つホロメンで、自分のライフが3以下でなければ使えない。<br><br>お互いのセンターホロメンとコラボホロメンに特殊ダメージ50を与える。ただし、この能力でダウンしてもライフは減らない。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP08-096", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-096_U.png", //SRC
		"優しいモンスター", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の推しホロメンが〈一条莉々華〉でなければ使えない。<br><br>自分のデッキから、[〈一条莉々華〉と〈限界飯〉]1枚ずつを公開し、手札に加える。そしてデッキをシャッフルする。その後、自分のアーカイブに〈限界飯〉が3枚以上あるなら、このターンの間、自分のステージの〈一条莉々華〉全員のアーツ+50。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP08-097", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-097_C.png", //SRC
		"りっちしょこらのハンバーグ", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"#食べ物", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のステージのホロメン1人を選ぶ。選んだホロメンのHP20回復。その後、自分のアーカイブに#食べ物を持つイベントが2枚以上あるなら、自分のアーカイブのエール1枚をそのホロメンに送る。<br><br>自分の〈りっちしょこらのハンバーグ〉はターンに1回しか使えない。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-098", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-098_U.png", //SRC
		"hololive Mythology", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のステージのホロメン全員が#Mythを持つホロメンでなければ使えない。<br><br>自分のデッキの上から4枚を公開する。その中から2枚を手札に加える。そして残ったカードをアーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP08-099", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-099_U.png", //SRC
		"HOLOTORI", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"以下の能力から1つを選んで使う。<br><br>■自分の#トリを持つホロメンのエール1枚をアーカイブする。アーカイブしたなら、自分のデッキを2枚引いた後、手札1枚をデッキの下に戻す。<br>■自分のアーカイブのエール1枚を自分の#トリを持つホロメンに送る。<br><br>自分の〈HOLOTORI〉はターンに1回しか使えない。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-100", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-100_U.png", //SRC
		"Myth", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、#Mythを持つホロメンを好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP08-101", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-101_U.png", //SRC
		"We are ReGLOSS", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のステージのホロメン全員が#ReGLOSSを持つホロメンでなければ使えない。<br><br>自分のデッキから、#ReGLOSSを持つホロメン2枚を公開し、手札に加える。そしてデッキをシャッフルする。その後、自分のステージのホロメンが相手より少ないなら、自分のデッキを1枚引いた後、手札1枚をアーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP08-102", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-102_C.png", //SRC
		"クールなパーカー", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"#Buzzグッズ", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このツールが付いているホロメンのアーツ+10。<br><br>◆Buzzホロメンに付いていたら能力追加<br>[ターンに1回]このホロメンが相手のホロメンをダウンさせた時、自分のデッキを2枚引く。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-103", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-103_U.png", //SRC
		"ホロマント", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■このツールが付いているホロメンのHP+50。<br>■このツールが付いているホロメンがダウンした時、自分のライフ-1。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-104", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-104_C.png", //SRC
		"けはい", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◆〈水宮枢〉に付いていたら能力追加<br>■[センターポジション・コラボポジション限定]相手のセンターホロメンのバトンタッチに必要な無色+1。<br>■このホロメンのBloomレベルが上がった時、自分のデッキを1枚引く。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-105", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-105_C.png", //SRC
		"Bloom&Gloom", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのHP+20。<br><br>◆〈IRyS〉に付いていたら能力追加<br>このホロメンに白エールと紫エールが付いているなら、このホロメンのアーツ+20。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-106", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-106_C.png", //SRC
		"GuyRyS", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"相手のターンで、このファンが付いているホロメンがダウンした時、このファンが付いているホロメンのエール1枚を、自分の他のホロメンに付け替える。<br><br>このファンは、自分の〈IRyS〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-107", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-107_C.png", //SRC
		"Otomo", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このファンが付いているホロメンのアーツ+10。<br><br>このファンをホロメンに手札かアーカイブから付けた時、このファンが付いているホロメンをアクティブにするかお休みさせる。<br><br>このファンは、自分の〈セシリア・イマーグリーン〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-108", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-108_C.png", //SRC
		"いたずらなRuffians", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このファンが付いているホロメンのHP+10。<br><br>相手のターンで、このファンが付いているホロメンがダウンした時、このファンが付いているホロメンに赤エールが付いているなら、自分のデッキを1枚引く。<br><br>このファンは、自分の〈フワワ・アビスガード〉か〈モココ・アビスガード〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-109", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-109_C.png", //SRC
		"ルイ友", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このファンが付いているホロメンのアーツ+10。<br><br>相手のターンで、このファンが付いているホロメンがダウンした時、このファンが付いているホロメンの[赤エールか紫エール]1枚を自分の他のホロメンに付け替える。<br><br>このファンは、自分の〈鷹嶺ルイ〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP08-110", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP08/hBP08-110_C.png", //SRC
		"Takodachi", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック バウンサーバウンド", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このファンが付いているホロメンのアーツ+10。<br><br>[センターポジション限定]相手のセンターホロメンとコラボホロメンは、すべての色を持つホロメンとして扱う。<br><br>このファンは、自分の〈一伊那尓栖〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hEB01-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hEB01-001_OSR.png", //SRC
		"ときのそら", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"赤", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"浜辺のヴィーナス<br>自分のターンが終了する時、自分のセンターホロメンとコラボホロメンが〈ときのそら〉なら、自分のデッキの上から1枚をホロパワーにする。さらに、自分のステージに2ndホロメンがいるなら、自分のデッキを1枚引く。", //STAGESKILL
		"[ホロパワー:-4]<br>ロマンスは突然に<br>[ターンに1回]自分のステージの〈ときのそら〉1人を選ぶ。選んだホロメンを、自分のデッキの〈ときのそら〉を使ってBloomさせる。そしてデッキをシャッフルする。このターンの間、選んだホロメンのアーツに必要な無色-1。", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hEB01-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hEB01-002_OSR.png", //SRC
		"宝鐘マリン", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"青", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"魔性の再演<br>自分のパフォーマンスステップが開始する時、自分のコラボホロメンがいるなら、自分のこのターンにBloomしたセンターの〈宝鐘マリン〉を、自分の手札の青ホロメンを使ってもう1回Bloomできる。", //STAGESKILL
		"[ホロパワー:-2]<br>Uh~ 刺激的すぎたかナ~?<br>[ターンに1回]相手のDebut以外のバックホロメン1人に特殊ダメージ50を与える。その後、自分のセンターホロメンに重なっているホロメンが3枚以上あるなら、相手のDebut以外のバックホロメン1人に特殊ダメージ50を与える。", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hEB01-003", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hEB01-003_OSR.png", //SRC
		"博衣こより", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"黄", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"助手くん限定の『こよ色観測』<br>自分のステージの〈こよりの助手くん〉1枚につき、自分の推しスキルと自分の黄の〈博衣こより〉の能力で、デッキの上から公開する枚数+1。", //STAGESKILL
		"[ホロパワー:-2]<br>解析完了! 二人だけの独占海域<br>[ターンに1回]自分のデッキの上から、自分のステージのエールと同じ枚数を公開する。その中にホロメンが3枚以上あるなら、このターンの間、自分のステージの〈博衣こより〉全員のアーツ+30。そして公開したDebut以外のホロメンすべてを手札に加え、残ったカードをアーカイブする。", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hEB01-004", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hEB01-004_C.png", //SRC
		"ときのそら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌 #サマー", //TAG
		"C", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"赤", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"赤<br>心地よい距離感<br>20<br>自分のデッキを1枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hEB01-005", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hEB01-005_U.png", //SRC
		"ときのそら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌 #サマー", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"赤", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>うんうん、今度海に行かないって?<br>自分が後攻で最初のターンなら、自分のデッキから、エクストラを持つDebut〈ときのそら〉1~3枚をステージに出す。そしてデッキをシャッフルする。3枚出したなら、自分の手札1枚をデッキの下に戻す。", //KEYWORD
		"◇<br>いいよー! 誘ってくれてうれしい!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hEB01-006", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hEB01-006_C.png", //SRC
		"ときのそら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌 #サマー", //TAG
		"C", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"赤", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>私、浴衣……どうかな?<br>相手のターンで、このホロメンがダウンした時、このホロメンに付いているサポートカード1枚を手札に戻せる。", //KEYWORD
		"赤◇<br>はぐれないように、ね?<br>50+<br>このアーツの対象が1st以上のホロメンなら、このアーツ+30。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hEB01-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hEB01-007_U.png", //SRC
		"ときのそら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌 #サマー", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"赤", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ふたりだけの特別ツアー!<br>自分のデッキを1枚引き、手札1枚をデッキの下に戻す。", //KEYWORD
		"◇<br>よそ見しちゃダメだよ?<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hEB01-008", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hEB01-008_R.png", //SRC
		"ときのそら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌 #サマー", //TAG
		"R", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"赤", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>私の自信作、食べてみる?<br>自分のデッキから、〈STAR STAR☆T〉1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"赤赤<br>夏の熱気のせいにさせて<br>70", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hEB01-009", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hEB01-009_R.png", //SRC
		"ときのそら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌 #サマー", //TAG
		"R", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"赤", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>この歌は、あなたのために。<br>自分のデッキから、2nd〈ときのそら〉1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"赤◇<br>誰より、特別だって気づいてる?<br>50紫+50<br>自分のアーカイブのホロメン1~3枚をデッキに戻してシャッフルする。その後、自分のデッキを1枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hEB01-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hEB01-010_RR.png", //SRC
		"ときのそら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌 #サマー", //TAG
		"RR", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"赤", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>今日は、いつもの道も特別だね<br>[センターポジション限定]サイコロを1回振れる。奇数なら、相手のバックホロメン1人を選ぶ。相手のセンターホロメンと選んだホロメンを交代させる。", //KEYWORD
		"赤◇◇<br>振り返れば、いつもあなたが。<br>100緑+50<br>自分のバックのアクティブな2nd〈ときのそら〉1人をお休みさせることができる:このホロメンはアーツを使った後、同じアーツをもう1回使う。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hEB01-011", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hEB01-011_C.png", //SRC
		"宝鐘マリン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #絵 #海 #サマー", //TAG
		"C", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"青", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"青<br>夏祭りってテンションあがるよナぁ~<br>20<br>このホロメンのエール1枚をアーカイブできる:自分のデッキから、#サマーを持つ〈宝鐘マリン〉1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hEB01-012", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hEB01-012_U.png", //SRC
		"宝鐘マリン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #絵 #海 #サマー", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"青", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>船長と海に行きたいって~?<br>自分が後攻で最初のターンなら、自分のデッキから、ブルームエフェクトを持つ〈宝鐘マリン〉1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>船長の水着見せつけちゃうゾ♡<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hEB01-013", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hEB01-013_C.png", //SRC
		"宝鐘マリン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #絵 #海 #サマー", //TAG
		"C", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"青", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>わざと隙、見せてるんだゾ?<br>このホロメンに重なっているホロメン1枚をアーカイブできる:自分のエールデッキの上から1枚を自分のホロメンに送る。", //KEYWORD
		"◇◇<br>人混み抜けて……二人きりになっちゃう?<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hEB01-014", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hEB01-014_U.png", //SRC
		"宝鐘マリン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #絵 #海 #サマー", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"青", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>眩しいのは太陽? それとも……マリン?<br>相手のバックホロメン1人に特殊ダメージ10を与える。", //KEYWORD
		"青<br>遠慮しないで、マリンにぜーんぶ委ねちゃいな?<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hEB01-015", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hEB01-015_R.png", //SRC
		"宝鐘マリン", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #絵 #海 #サマー", //TAG
		"R", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"青", //COLOR
		"250", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"青◇<br>隣、空けて待ってるんだけど...<br>60<br>このホロメンに重なっているホロメンが2枚以上あるなら、自分のステージのエール1枚をアーカイブできる:自分のエールデッキの上から1枚を自分のホロメンに送る。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hEB01-016", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hEB01-016_R.png", //SRC
		"宝鐘マリン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #絵 #海 #サマー", //TAG
		"R", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"青", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>一生、マリンのトリコでしょ?<br>40+白+50<br>このホロメンに重なっているホロメンが3枚以上あるなら、このアーツ+50。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hEB01-017", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hEB01-017_RR.png", //SRC
		"宝鐘マリン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #絵 #海 #サマー", //TAG
		"RR", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"青", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>キミにも一口、あげるゾ♡<br>自分のアーカイブのエール1枚をこのホロメンに送る。", //KEYWORD
		"青青◇◇<br>ねぇ、口元のチョコ……とって?♡<br>100+赤+50<br>自分の推しホロメンが〈宝鐘マリン〉なら、このホロメンに重なっているホロメンすべてをアーカイブできる:1枚以上アーカイブしたなら、このアーツ+100。5枚以上アーカイブしたなら、さらに、相手のDebut以外のバックホロメン1人に特殊ダメージ100を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hEB01-018", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hEB01-018_C.png", //SRC
		"博衣こより", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #ケモミミ #サマー", //TAG
		"C", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"黄", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>こよを夏祭りに連れて行って?<br>相手のターンで、このホロメンがダウンした時、このホロメンに付いている#こよラボを持つサポートカード1枚を手札に戻せる。", //KEYWORD
		"◇<br>ドキドキしちゃうね♡<br>20+<br>このホロメンに#こよラボを持つサポートカードが付いているなら、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hEB01-019", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hEB01-019_U.png", //SRC
		"博衣こより", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #ケモミミ #サマー", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"黄", //COLOR
		"140", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>え、今度のお休みの日に海に行こうって?<br>自分が後攻で最初のターンなら、自分のデッキから、[Debutホロメンと#こよラボを持つサポートカード]1枚ずつを公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>こよの水着、期待しててねっ♡<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hEB01-020", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hEB01-020_C.png", //SRC
		"博衣こより", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #ケモミミ #サマー", //TAG
		"C", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"黄", //COLOR
		"190", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>助手くんの好みを研究して、選んだ浴衣だよっ♡<br>30", //ART1
		"黄◇<br>ドキッとさせる実験開始~!<br>50+<br>自分のデッキの上から、自分のステージのエールと同じ枚数を公開する。公開したホロメン1枚につき、このアーツ+10。そして公開したカードをデッキに戻してシャッフルする。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hEB01-021", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hEB01-021_U.png", //SRC
		"博衣こより", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #ケモミミ #サマー", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"黄", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>助手くんの夏は、こよが独り占め♡<br>自分のステージの〈こよりの助手くん〉1枚につき、自分のホロメン1人のHP20回復。", //KEYWORD
		"◇<br>捕まえちゃった!わおーん!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hEB01-022", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hEB01-022_R.png", //SRC
		"博衣こより", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #ケモミミ #サマー", //TAG
		"R", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"黄", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>こよが掃除しに来たよ~!<br>自分のアーカイブの〈こよりの助手くん〉1~2枚を手札に戻せる。", //KEYWORD
		"黄<br>助手くん、これ、なぁに?<br>30+<br>自分のステージに2ndホロメンがいるなら、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hEB01-023", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hEB01-023_R.png", //SRC
		"博衣こより", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #ケモミミ #サマー", //TAG
		"R", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"黄", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>助手くんお待ちかね、こよの水着姿だよ!<br>自分のアーカイブの〈博衣こより〉1~4枚を好きな順でデッキの下に戻せる。4枚戻したなら、自分のアーカイブの#こよラボを持つサポートカード1枚を自分の〈博衣こより〉に付けられる。", //KEYWORD
		"◇◇<br>こよ以外見えなくしちゃった!♡<br>50白+50<br>自分の手札が自分のステージの〈こよりの助手くん〉の枚数と同じになるまで、自分のデッキを引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hEB01-024", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hEB01-024_RR.png", //SRC
		"博衣こより", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #ケモミミ #サマー", //TAG
		"RR", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"黄", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>こよに溺れちゃえ~っ!<br>このホロメンに付いている〈こよりの助手くん〉1枚につき、このホロメンのHP+10し、このホロメンのアーツに必要な無色-1。", //KEYWORD
		"黄◇◇<br>皆にはナイショの、特別な時間…♡<br>120+白+50<br>自分のデッキの上から、自分のステージのエールと同じ枚数を公開する。公開したホロメン1枚につき、このアーツ+20し、自分のホロメン1人のHP20回復。そして公開したカードをデッキに戻してシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hEB01-025", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hEB01-025_C.png", //SRC
		"サマーパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のライフが2以上なら、自分のデッキから、#サマーを持つDebutホロメン1枚をステージに出す。そしてデッキをシャッフルする。自分のライフが1なら、自分のデッキから、#サマーを持つホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hEB01-026", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hEB01-026_U.png", //SRC
		"クマリン", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の推しホロメンが〈宝鐘マリン〉でなければ使えない。<br><br>自分のデッキを2枚引く。その後、自分の手札の〈宝鐘マリン〉1枚を公開し、デッキの下に戻せる。戻したなら、自分のデッキを2枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hEB01-027", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hEB01-027_C.png", //SRC
		"サマーライブ", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"C", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このターンの間、自分のステージの#サマーを持つホロメン全員のアーツ+30。その後、自分のアーカイブのエール1枚を自分のホロメンに送る。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hEB01-028", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hEB01-028_C.png", //SRC
		"スイカ割り", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"C", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のステージの2ndホロメン1人を選ぶ。このターンの間、選んだホロメンのアーツ+30し、そのホロメンがアーツダメージでホロメンをダウンさせた時、自分のデッキを2枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hEB01-029", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hEB01-029_C.png", //SRC
		"スプラッシュシュート", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"C", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のセンターホロメンとコラボホロメンが#サマーを持つホロメンでなければ使えない。<br><br>相手のセンターホロメンかコラボホロメンに特殊ダメージ30を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"自分の〈スプラッシュシュート〉はターンに1回しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hEB01-030", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hEB01-030_U.png", //SRC
		"ホロライブ・サマー", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを2枚引く。その後、自分のステージに#サマーを持つホロメンが3人以上いるなら、自分のデッキの上から2枚を見る。その中から1枚を手札に加える。そして残ったカードをアーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hEB01-031", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hEB01-031_C.png", //SRC
		"水遊び", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"C", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のアーカイブのエール1枚を自分の#サマーを持つホロメンに送る。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hEB01-032", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hEB01-032_U.png", //SRC
		"STAR STAR☆T", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の推しホロメンが〈ときのそら〉なら、自分が先攻で最初のターンでも使える。<br><br>自分のデッキを3枚引き、手札1枚をデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hEB01-033", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hEB01-033_C.png", //SRC
		"ビーチボール", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"", //TAG
		"C", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このツールが付いている#サマーを持つホロメンのアーツ+10。<br><br>このツールが付いているホロメンがアーツを使った時、このツールを自分の#サマーを持つ[センターホロメンかコラボホロメン]に付け替えられる。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hEB01-034", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hEB01-034_U.png", //SRC
		"なんでも爆解!", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"#こよラボ", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このツールが付いているホロメンのアーツ+10。<br><br>◆2nd〈博衣こより〉に付いていたら能力追加<br>[センターポジション・コラボポジション限定]自分のパフォーマンスステップが終了する時、このホロメンに付いている〈なんでも爆解!〉1枚をアーカイブできる:相手のセンターホロメンに特殊ダメージ30を与える。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-021", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP01-021_C_02.png", //SRC
		"ときのそら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"C", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"白", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"白<br>みんな~こんそめ~<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-026", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP01-026_U_02.png", //SRC
		"ベスティア・ゼータ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"白", //COLOR
		"110", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>新たな運命<br>DebutからBloomした時、自分のデッキから、#ID3期生を持つBuzz以外の[Debutホロメンか1stホロメン]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>ステージみんな「私のもの」<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-031", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP01-031_R_02.png", //SRC
		"IRyS", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #歌", //TAG
		"R", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"白", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>希望の庭園<br>自分のホロパワーを見る。その中から1枚を公開し、手札に加える。そして自分のデッキの上から1枚をホロパワーにする。", //KEYWORD
		"白◇◇<br>約束の力<br>50+赤+50<br>自分の#Promiseを持つホロメン1人につき、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-039", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP01-039_U_02.png", //SRC
		"兎田ぺこら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ケモミミ", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"緑", //COLOR
		"60", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ギャラクシーアイドル<br>自分の推しホロメンが〈兎田ぺこら〉の時、サイコロを1回振れる:偶数の時、自分のエールデッキの上から1枚を、自分のホロメンに送る。", //KEYWORD
		"◇<br>無重力ジャンプ!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-041", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP01-041_U_02.png", //SRC
		"兎田ぺこら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ケモミミ", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"緑", //COLOR
		"90", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>成長した兎田ぺこらを<br>自分のエールデッキの上から1枚を、自分のセンターホロメンかコラボホロメンに送る。", //KEYWORD
		"◇<br>見逃しちゃだめぺこだよ!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-050", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP01-050_U_02.png", //SRC
		"風真いろは", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"緑", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>用心棒<br>[コラボポジション限定]相手のホロメンのアーツは、自分のコラボホロメンしか対象にできない(特殊ダメージは除く)。", //KEYWORD
		"緑◇<br>元気を全力でお届けします!<br>20<br>自分のエールデッキの上から1枚を、自分の〈風真いろは〉以外の#秘密結社holoXを持つホロメンに送る。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-051", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP01-051_RR_02.png", //SRC
		"風真いろは", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX", //TAG
		"RR", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"緑", //COLOR
		"250", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"緑◇<br>エールを束ねて<br>50+<br>[コラボポジション限定]このホロメンのエール1枚につき、このアーツ+20(エールは最大5枚まで)。", //ART1
		"緑◇◇<br>風華の輝き<br>70", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP01-054", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP01-054_U_02.png", //SRC
		"アイラニ・イオフィフティーン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #絵", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"緑", //COLOR
		"120", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>緑の光が広がる海<br>自分のエールデッキの上から1枚を、自分の〈アイラニ・イオフィフティーン〉以外の#IDを持つホロメンに送る。", //KEYWORD
		"◇<br>楽しみにしてるよ!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-055", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP01-055_R_02.png", //SRC
		"アイラニ・イオフィフティーン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #絵", //TAG
		"R", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"緑", //COLOR
		"180", //HP
		"2nd", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>AREA 15<br>自分のアーカイブのエール1枚ずつを、自分の#IDを持つホロメン1~3人に送れる。", //KEYWORD
		"緑◇◇<br>リレーションスカイ<br>100+青+50<br>自分のステージに〈アイラニ・イオフィフティーン〉以外の#IDを持つホロメンがいる時、このアーツ+50。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-060", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP01-060_U_02.png", //SRC
		"鷹嶺ルイ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #トリ #お酒", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"赤", //COLOR
		"100", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>本当にみんなのおかげ!!<br>DebutからBloomした時、自分の手札1枚をアーカイブできる:自分のデッキを2枚引く。", //KEYWORD
		"◇<br>しっかりついてきてよね!<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-061", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP01-061_R_02.png", //SRC
		"鷹嶺ルイ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #トリ #お酒", //TAG
		"R", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"赤", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>組織の司令塔<br>自分のアーカイブの#秘密結社holoXを持つホロメン1~2枚を手札に戻せる。", //KEYWORD
		"赤赤◇<br>ホークレイヴ<br>60黄+50<br>自分の手札1~5枚をアーカイブできる:相手のセンターホロメンかコラボホロメンどちらかに、アーカイブしたカード1枚につき特殊ダメージ20を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-065", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP01-065_U_02.png", //SRC
		"小鳥遊キアラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #トリ", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"赤", //COLOR
		"110", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>Let's do this!!!!<br>自分のデッキの上から3枚を見る。その中から、ホロメン1枚を公開し、手札に加える。そして残ったカードをアーカイブする。", //KEYWORD
		"◇<br>盛り上げたいとおもいます!<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-067", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP01-067_RR_02.png", //SRC
		"小鳥遊キアラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #トリ", //TAG
		"RR", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"赤", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"赤赤<br>焔色の導き<br>70緑+50", //ART1
		"赤赤赤<br>マジェスティック・フェニックス<br>80+緑+50<br>自分のアーカイブのホロメン1枚につき、このアーツ+10。そして自分のアーカイブのホロメン6枚をデッキに戻してシャッフルする。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-070", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP01-070_U_02.png", //SRC
		"尾丸ポルカ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ケモミミ", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"赤", //COLOR
		"110", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>宴の始まりだ!<br>自分のデッキから、ファン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"赤◇<br>共依存<br>70<br>このアーツは、このホロメンに〈座員〉が付いていないと使えない。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-074", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP01-074_U_02.png", //SRC
		"ハコス・ベールズ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #ケモミミ", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"赤", //COLOR
		"90", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ネズミアイドルがいよいよ登場!<br>DebutからBloomした時、自分のアーカイブの[Debutホロメンか1stホロメン]1枚を手札に戻せる:戻したカードが#ENを持つ時、相手のコラボホロメンに特殊ダメージ20を与える。", //KEYWORD
		"◇<br>楽しい時間の始まりだ!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-081", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP01-081_RR_02.png", //SRC
		"星街すいせい", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"RR", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"青", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>空を駆ける光<br>自分のエールデッキの上から1枚を、自分の青ホロメンに送る。", //KEYWORD
		"青青青◇<br>輝く彗星<br>60+赤+50<br>このホロメンの青エール2枚をアーカイブできる:このホロメンに重なっているホロメン1枚につき、このアーツ+60(このアーツは相手のバックホロメンも対象にできる)。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-090", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP01-090_U_02.png", //SRC
		"ムーナ・ホシノヴァ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #歌", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"青", //COLOR
		"110", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ラピスラズリ<br>自分のエールデッキから、[緑エールか青エール]1枚を公開し、自分のホロメンに送る。そしてエールデッキをシャッフルする。", //KEYWORD
		"◇<br>楽しみにしてて!!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-094", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP01-094_U_02.png", //SRC
		"オーロ・クロニー", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"青", //COLOR
		"120", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>クロにちは!<br>自分のエールデッキから、自分の#Promiseを持つホロメン1人と同色のエール1枚を公開し、自分の#Promiseを持つホロメンに送る。そしてエールデッキをシャッフルする。", //KEYWORD
		"◇<br>忘れられないfesにしよう!<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-011", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP02-011_U_02.png", //SRC
		"白上フブキ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #ゲーマーズ #ケモミミ #絵", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"白", //COLOR
		"120", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>白上から目をそらしちゃ<br>自分のデッキから、#白上'sキャラクターを持つカード1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>ダメですよっ!<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-016", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP02-016_U_02.png", //SRC
		"白銀ノエル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #お酒", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"白", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ノエちゃんの勇姿……<br>DebutからBloomした時、自分のデッキから、#3期生を持つ[Debutホロメンか1stホロメンかSpotホロメン]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇◇<br>目に焼き付けるんだゾ♡<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-017", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP02-017_RR_02.png", //SRC
		"白銀ノエル", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #お酒", //TAG
		"RR", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"白", //COLOR
		"260", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇◇<br>ゆるふわ脳筋女騎士<br>50", //ART1
		"白◇◇<br>3期生ぱわー<br>60+<br>[コラボポジション限定]自分のステージのこのホロメン以外の#3期生を持つホロメン1人につき、このアーツ+20。ただし、数える人数は4人まで。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP02-022", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP02-022_R_02.png", //SRC
		"パヴォリア・レイネ", //NAME
		"ホロメン", //TYPE
		"ホロメン", //TYPE2
		"#ID #ID2期生 #トリ #絵", //TAG
		"R", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"緑", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>What AreYou Waiting For?<br>自分のデッキから、〈Tatang〉1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"緑◇<br>Spicy Night<br>40+<br>自分のステージにエールが2色以上ある時、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-023", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP02-023_RR_02.png", //SRC
		"パヴォリア・レイネ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID2期生 #トリ #絵", //TAG
		"RR", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"緑", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>Kanjeng<br>自分のエールデッキから、エール1枚を公開し、自分のホロメンに送る。そしてエールデッキをシャッフルする。", //KEYWORD
		"緑◇◇◇<br>孔雀の舞<br>100+白+50<br>自分のステージのエール1色につき、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-026", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP02-026_U_02.png", //SRC
		"大神ミオ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ #料理", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"緑", //COLOR
		"100", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>アイドルとして成長した姿<br>自分のエールデッキから、自分のステージの#ゲーマーズを持つホロメン1人と同色のエール1枚を公開し、自分のホロメンに送る。そしてエールデッキをシャッフルする。", //KEYWORD
		"◇<br>今年も見守っててね!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-027", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP02-027_RR_02.png", //SRC
		"大神ミオ", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ #料理", //TAG
		"RR", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"緑", //COLOR
		"240", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"緑◇<br>タロットの導き<br>60+<br>自分のデッキの上から1枚をアーカイブできる:アーカイブしたカードが、ホロメンの時、このアーツ+20。サポートカードの時、このアーツ+50。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP02-028", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP02-028_C_02.png", //SRC
		"宝鐘マリン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #絵 #海", //TAG
		"C", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"赤", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>宝鐘海賊団船長の宝鐘マリンですぅー!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP02-033", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP02-033_RR_02.png", //SRC
		"宝鐘マリン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #絵 #海", //TAG
		"RR", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"赤", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ゴシッククィーン<br>自分のアーカイブのホロメン1枚を手札に戻せる。その後、このホロメンに重なっているホロメンが3枚以上の時、相手のセンターホロメンかコラボホロメンに特殊ダメージ50を与える。", //KEYWORD
		"赤◇◇<br>キミたち~? 船長、かわいい?<br>80+紫+50<br>このホロメンに重なっているホロメン1枚につき、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-058", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP02-058_R_02.png", //SRC
		"森カリオペ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #歌", //TAG
		"R", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"紫", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>What's up?<br>自分のアーカイブの[〈森カリオペの鎌〉か〈Death-sensei〉]1枚を手札に戻せる。", //KEYWORD
		"紫◇<br>Dead Beat<br>30+<br>このホロメンにツールかマスコットが付いている時、このアーツ+30。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-059", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP02-059_RR_02.png", //SRC
		"森カリオペ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #歌", //TAG
		"RR", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"紫", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>Soul Voice<br>自分のデッキから、カード1枚を公開し、アーカイブする。そしてデッキをシャッフルする。", //KEYWORD
		"紫紫◇<br>Featuring Myth<br>80+青+50<br>自分のアーカイブに#Mythを持つホロメンが、4枚以上ある時、このアーツ+40。8枚以上ある時、さらに、このアーツ+40。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-067", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP02-067_U_02.png", //SRC
		"ネリッサ・レイヴンクロフト", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #歌 #トリ", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"紫", //COLOR
		"120", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ネリッサとお茶会<br>自分のデッキの上から3枚を見る。その中から、#歌を持つホロメン1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //KEYWORD
		"◇<br>コーヒーよりも紅茶です<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-023", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP03-023_R_02.png", //SRC
		"兎田ぺこら", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ケモミミ", //TAG
		"R", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"緑", //COLOR
		"230", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>あんたたちぃ<br>サイコロを1回振れる:偶数の時、自分のデッキから、ファン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"緑◇◇<br>カードするぺこ<br>80+<br>このターンに自分の〈兎田ぺこら〉の能力でサイコロを1回以上振っていた時、このアーツ+40。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP03-029", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP03-029_R_02.png", //SRC
		"さくらみこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #ベイビー", //TAG
		"R", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"赤", //COLOR
		"130", //HP
		"1st", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>にぇ<br>自分のデッキから、〈35P〉1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"赤◇<br>35Pと記念写真<br>30+<br>このホロメンに〈35P〉が付いている時、このアーツ+30。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-034", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP03-034_RR_02.png", //SRC
		"赤井はあと", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #料理", //TAG
		"RR", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"赤", //COLOR
		"240", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>もう1人のはあと<br>自分のアーカイブの#1期生を持つBuzz以外の[1stホロメンか2ndホロメン]1枚を手札に戻せる。", //KEYWORD
		"赤◇<br>レッド オア ルージュ<br>40+<br>サイコロを1回振れる:奇数の時、相手のセンターホロメンとコラボホロメンに特殊ダメージ20を与える。偶数の時、このアーツ+40。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP03-036", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP03-036_R_02.png", //SRC
		"小鳥遊キアラ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Myth #トリ", //TAG
		"R", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"赤", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ハッピータイム<br>自分のデッキから、〈小鳥遊キアラ〉1~4枚を公開し、アーカイブできる。そしてデッキをシャッフルする。", //KEYWORD
		"赤◇<br>鋼の翼<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-044", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP03-044_R_02.png", //SRC
		"星街すいせい", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"R", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"青", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>プラネットステージ<br>自分のデッキの上から4枚を見る。その中から、〈星街すいせい〉1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //KEYWORD
		"青◇<br>バーチャルゴースト<br>40<br>自分の推しホロメンが〈星街すいせい〉の時、このホロメンの青エール1枚を、自分のバックホロメンの〈星街すいせい〉に付け替えられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-050", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP03-050_R_02.png", //SRC
		"FUWAMOCO", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #ケモミミ", //TAG
		"R", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"青赤", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇◇<br>魔界乃番犬シスターズ<br>40<br>自分のエールデッキから、[赤エールか青エール]1枚を公開し、自分の#Adventを持つホロメンに送る。そしてエールデッキをシャッフルする。", //ART1
		"青赤<br>2人揃ってFUWAMOCOです!<br>60", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンは〈フワワ・アビスガード〉〈モココ・アビスガード〉としても扱う", //EXTRA
		"" //BAN
		],
	[
		"hBP03-059", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP03-059_U_02.png", //SRC
		"ロボ子さん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #シューター", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"紫", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>PONしたらその分<br>自分のデッキの上から3枚を見る。その中から、#0期生を持つホロメン1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //KEYWORD
		"◇<br>笑顔になーーれっ<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-060", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP03-060_R_02.png", //SRC
		"ロボ子さん", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #シューター", //TAG
		"R", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"紫", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>自称【高性能】<br>70+緑+50<br>相手のステージにエールが7枚以上ある時、このアーツ+70。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-065", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP03-065_R_02.png", //SRC
		"戌神ころね", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ", //TAG
		"R", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"黄", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>ボクシングスタイル<br>[コラボポジション限定]相手のメインステップの間、自分のセンターホロメンの〈戌神ころね〉のHPは相手の能力で減らず、変動しない。", //KEYWORD
		"◇◇<br>ほらよ~<br>30<br>自分のエールデッキの上から1枚を、自分の#ゲーマーズを持つホロメンに送る。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-070", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP03-070_U_02.png", //SRC
		"角巻わため", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #ケモミミ #歌", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"黄", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>めいっぱい歌って踊ります!<br>自分のステージのホロメンが5人以下の時、自分のデッキから、Debutホロメンの〈角巻わため〉1枚を公開し、ステージに出せる。そしてデッキをシャッフルする。", //KEYWORD
		"◇◇<br>最後まで見ててね、わためいと!<br>30<br>自分のエールデッキの上から1枚を、自分のバックホロメンの〈角巻わため〉に送る。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-008", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP04-008_C_02.png", //SRC
		"博衣こより", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #ケモミミ", //TAG
		"C", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"白", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>こんこよ~<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP04-012", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP04-012_R_02.png", //SRC
		"博衣こより", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX #ケモミミ", //TAG
		"R", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"白", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>はい! はい! はい! はい!<br>自分のデッキから、#こよラボを持つサポートカード1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"白<br>助手くんとこよはずっと一緒だよ!<br>30<br>このホロメンに〈こよりの助手くん〉が付いている時、自分のデッキを1枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-047", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP04-047_R_02.png", //SRC
		"雪花ラミィ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ハーフエルフ #お酒", //TAG
		"R", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"青", //COLOR
		"120", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>fleur<br>自分の〈雪民〉が付いている〈雪花ラミィ〉がいる時、相手のホロメン1人に特殊ダメージ20を与える。ただし、ダウンしても相手のライフは減らない。", //KEYWORD
		"青◇<br>雪が煌く花束<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-071", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP04-071_R_02.png", //SRC
		"大空スバル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #トリ", //TAG
		"R", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"黄", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"黄<br>しゅばっ!<br>20<br>自分のエールデッキの上から1枚を、このホロメンに送る。", //ART1
		"黄◇◇<br>最強で楽しい毎日<br>90", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-072", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP04-072_RR_02.png", //SRC
		"大空スバル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #歌 #トリ", //TAG
		"RR", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"黄", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>サンライトステージ<br>自分のアーカイブの黄エール1枚を自分のホロメンに送れる。", //KEYWORD
		"黄黄◇<br>太陽少女<br>100+白+50<br>お互いのステージのエール1枚につき、このアーツ+10。ただし、数える枚数は8枚まで。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP04-085", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP04-085_U_02.png", //SRC
		"桃鈴ねね", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #歌 #絵", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"黄", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>最高の気分!!!!!!!!!!!!!!<br>自分のエールデッキから、自分のステージの#5期生を持つホロメン1人と同色のエール1枚を公開し、自分の#5期生を持つホロメンに送る。そしてエールデッキをシャッフルする。", //KEYWORD
		"◇<br>いっぱいがんばるぞい!!!!!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-016", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP05-016_RR_02.png", //SRC
		"兎田ぺこら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #ケモミミ", //TAG
		"RR", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"白", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>最強女神<br>このホロメンがアーツを使った時、そのアーツでサイコロを振って出た目の合計数が奇数なら、自分のデッキを1枚引く。偶数なら、自分のデッキを2枚引く。", //KEYWORD
		"◇◇◇◇<br>ウーサペコラを崇めるぺこ<br>120+赤+50<br>このホロメンに重なっているホロメン1枚につき、サイコロを1回振れる:出た目の合計数1につき、このアーツ+10。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-045", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP05-045_RR_02.png", //SRC
		"猫又おかゆ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ", //TAG
		"RR", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"青", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>自分らしく居られる場所<br>[センターポジション限定]自分の推しホロメンの〈猫又おかゆ〉と自分のステージの〈猫又おかゆ〉全員が相手のセンターホロメンに与える特殊ダメージ", //KEYWORD
		"青青◇<br>僕のコト、大好きになってみない?<br>120白+50<br>相手のホロメン1人に特殊ダメージ20を与える。その後、自分のアーカイブのエール1枚を自分の#ゲーマーズを持つバックホロメンに送れる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-060", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP05-060_R_02.png", //SRC
		"ネリッサ・レイヴンクロフト", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #歌 #トリ", //TAG
		"R", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"紫", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>月の光<br>自分のデッキから、[〈ネリッサ・レイヴンクロフトの杖〉か〈Jailbird〉]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"紫◇<br>艶なる宴<br>40<br>自分の手札1枚をアーカイブできる:相手のセンターホロメンかコラボホロメンに特殊ダメージ20を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-074", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP05-074_C_04.png", //SRC
		"フレンドリーパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキから、エクストラ「このホロメンはデッキに何枚でも入れられる」を持つDebutホロメン1~2枚を公開し、ステージに出す。そしてデッキをシャッフルする。Debutホロメンを2枚出したなら、さらに、自分の手札1枚をデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-080", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hBP05-080_U_t02.png", //SRC
		"SorAZセレブレーション", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを2枚引く。その後、自分のデッキの上から5枚を見る。その中から、1stホロメン1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD02-006", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hSD02-006_C_02.png", //SRC
		"百鬼あやめ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #シューター", //TAG
		"C", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"赤", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>お誕生日会<br>自分の手札1枚をアーカイブできる:相手のセンターホロメンかコラボホロメンに特殊ダメージ20を与える。", //KEYWORD
		"赤<br>一緒にお祝い<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD02-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hSD02-007_U_02.png", //SRC
		"百鬼あやめ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #シューター", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"赤", //COLOR
		"120", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>どーっちどっち♪<br>DebutからBloomした時、自分のデッキの上から2枚を見る。その中から、1枚を公開し、手札に加える。そして残ったカードをアーカイブする。", //KEYWORD
		"◇<br>輝いた余を見逃さないでね~~!!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD03-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hSD03-007_U_02.png", //SRC
		"猫又おかゆ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"青", //COLOR
		"110", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>また、たくさん笑ってよね!<br>自分のアーカイブのエール1枚を自分の#ゲーマーズを持つホロメンに送れる。", //KEYWORD
		"◇<br>全力で僕なりの歌、お届けします!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD04-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hSD04-007_U_02.png", //SRC
		"癒月ちょこ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #料理", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"紫", //COLOR
		"110", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ちょっこーん!<br>自分のアーカイブのLIMITED以外のイベント1枚を手札に戻せる。", //KEYWORD
		"◇◇<br>大好き!ちゅっ♡<br>30<br>自分のバックホロメン1人のHP20回復。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD05-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hSD05-007_U_02.png", //SRC
		"轟はじめ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #ベイビー", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"白", //COLOR
		"120", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>宇宙一の番長を目指すなんでも屋<br>自分のデッキを1枚引く。", //KEYWORD
		"◇<br>度胸、愛嬌、最強<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD06-005", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hSD06-005_C_02.png", //SRC
		"風真いろは", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX", //TAG
		"C", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"緑", //COLOR
		"120", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>かざまとおでかけ<br>自分のエールデッキの上から1枚を、自分の#秘密結社holoXを持つホロメンに送る。", //KEYWORD
		"緑<br>かざまといっしょ!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD08-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hSD08-007_C_02.png", //SRC
		"角巻わため", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #ケモミミ #歌 #サマー", //TAG
		"C", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"黄", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>みんなと夏祭り<br>自分のアーカイブのエール1枚を自分の#4期生を持つ2ndホロメンに送れる。", //KEYWORD
		"◇<br>わたあめおいしいねぇ<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD09-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hEB01/hSD09-002_U_02.png", //SRC
		"宝鐘マリン", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #絵 #海 #サマー", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"赤", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ホロサマー<br>自分のデッキの上から5枚を見る。その中から、#サマーを持つDebutホロメン1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //KEYWORD
		"◇<br>船長も一緒にい・か・が?<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-104", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-104_C.png", //SRC
		"ふつうのパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキから、Debutホロメン1枚を公開し、ステージに出す。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-107", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-107_C.png", //SRC
		"アンコール", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"C", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のアーカイブのエール1~3枚をエールデッキに戻す。そしてエールデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-118", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-118_C.png", //SRC
		"あん肝", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"C", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのHP+10。<br><br>◆〈ときのそら〉に付いていたら能力追加<br>このマスコットが付いているホロメンがアーツを使う時、このマスコットを白エールとしても扱う。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-079", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-079_U.png", //SRC
		"爆発の魔法", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"#魔法", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"相手のセンターホロメンかコラボホロメンに特殊ダメージ20を与える。ただし、ダウンしても相手のライフは減らない。自分の#魔法を持つイベントはターンに1回しか使えない。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP02-095", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP02/hBP02-095_C.png", //SRC
		"ドクロくん", //NAME
		"サポート", //TYPE
		"マスコット", //TYPE2
		"", //TAG
		"C", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このマスコットが付いているホロメンのアーツ+10。<br><br>◆〈宝鐘マリン〉に付いていたら能力追加<br>[センターポジション限定]このマスコットが付いているホロメンがBloomした時、自分のデッキを1枚引く。<br><br>マスコットは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP03-088", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP03/hBP03-088_U.png", //SRC
		"凸待ち", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のライフが相手より少ない時にしか使えない。<br><br>相手のコラボホロメンがいない時、相手は、自身のバックホロメン1人をコラボポジションに移動させる(移動はコラボとしては扱わない)。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP04-105", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-105_U.png", //SRC
		"こよりの助手くん", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"#こよラボ", //TAG
		"U", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このファンをホロメンに手札かアーカイブから付けた時、自分のステージのエール1枚を、このファンが付いているホロメンに付け替えられる。<br><br>このファンは、自分の〈博衣こより〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD01-018", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-018_C.png", //SRC
		"サブパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキの上から5枚を見る。その中から、LIMITEDのサポートカード1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD06-011", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD06/hSD06-011_C.png", //SRC
		"ﾁｬｷ丸", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"", //TAG
		"C", //RARE
		"エクストラブースター サマー・ホログラム", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このツールが付いているホロメンのアーツ+10。<br><br>◆1st以上の〈風真いろは〉に付いていたら能力追加<br>[ターンに1回]相手のターンで、このツールが付いているホロメンがダメージを受けた時、相手のセンターホロメンに特殊ダメージ20を与える。ただし、ダウンしても相手のライフは減らない。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-072", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP01-072_C_02.png", //SRC
		"ハコス・ベールズ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #ケモミミ", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"赤", //COLOR
		"80", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>WAZZUP!!<br>20<br>このホロメンに赤エールが付いている時、サイコロを1回振れる:奇数の時、相手のコラボホロメンに特殊ダメージ20を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP01-088", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP01-088_C_02.png", //SRC
		"ムーナ・ホシノヴァ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #歌", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"青", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"青<br>ムーン ムーン ムーナだよ!<br>10<br>サイコロを1回振れる:偶数の時、相手のバックホロメン1人に特殊ダメージ20を与える(ダウンしても相手のライフは減らない)。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP02-014", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP02-014_C_02.png", //SRC
		"白銀ノエル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #お酒", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"白", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>こんまっする~!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP02-024", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP02-024_C_02.png", //SRC
		"大神ミオ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ #料理", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"緑", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>うちうち、うちだよ~大神ミオだよ~<br>10<br>自分のステージのエール1枚を、自分の#JPを持つホロメンに付け替えられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP02-065", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP02-065_C_02.png", //SRC
		"ネリッサ・レイヴンクロフト", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #歌 #トリ", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"紫", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>Hiya darlings!<br>30+<br>このホロメンに赤エールが付いている時、このアーツ+10。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP03-051", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP03-051_C_02.png", //SRC
		"常闇トワ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #歌 #シューター", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"紫", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>こんやっぴー<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP04-039", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP04-039_C_02.png", //SRC
		"カエラ・コヴァルスキア", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"赤", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>おはエラ<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP04-043", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP04-043_C_02.png", //SRC
		"雪花ラミィ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ハーフエルフ #お酒", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"青", //COLOR
		"90", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>こんらみ~<br>20<br>相手のホロメン1人に特殊ダメージ10を与える。ただし、ダウンしても相手のライフは減らない。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP04-067", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP04-067_C_02.png", //SRC
		"大空スバル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #トリ", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"黄", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"黄<br>あじまる! あじまる!<br>20", //ART1
		"黄◇◇<br>ちわーす! ホロライブ2期生 大空スバルっス!!<br>60", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP04-079", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP04-079_C_02.png", //SRC
		"夏色まつり", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #シューター", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"黄", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>わっしょ~い!<br>相手のターンで、このホロメンがダウンした時、このホロメンのエール1枚を、自分の他のホロメンに付け替えられる。", //KEYWORD
		"◇<br>ホロライブの清楚担当<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hBP04-106", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP04/hBP04-106_U.png", //SRC
		"雪民", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このファンが付いているホロメンが、相手のセンターホロメンに与える特殊ダメージ+10。<br><br>このファンは、自分の〈雪花ラミィ〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-075", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-075_C.png", //SRC
		"牛丼", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"#食べ物", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のホロメン1人を選ぶ。このターンの間、選んだホロメンのバトンタッチに必要な無色-2。その後、選んだホロメンのHP20回復。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-001_OSR.png", //SRC
		"大空スバル", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"白", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"秩序を守る署長<br>自分の〈大空スバル〉全員のアーツに必要な白-1。", //STAGESKILL
		"[ホロパワー:-2]<br>大空警察出動!<br>[ターンに1回]相手のステージのホロメン1人を選ぶ。自分のデッキから、選んだホロメンと同じBloomレベルの〈大空スバル〉1枚をステージに出す。そしてデッキをシャッフルする。", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-002_OSR.png", //SRC
		"轟はじめ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"白", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"目指せ、宇宙一の番長!<br>[ターンに1回]自分の〈轟はじめ〉がバトンタッチした時、自分のデッキの上から1枚をホロパワーにする。", //STAGESKILL
		"[ホロパワー:-X]<br>ウケたらなお好し、スベるも好し<br>[ターンに1回]自分のセンターの〈轟はじめ〉を選ぶ。このターンの間、この能力でアーカイブしたホロパワー1枚につき、選んだホロメンのアーツ+10。さらに、7枚以上なら、このターンの間、自分のステージの〈轟はじめ〉全員のアーツ+100。", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-003", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-003_OSR.png", //SRC
		"白銀ノエル", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"緑", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"鉄の胃袋大魔神<br>[ターンに1回]自分が〈牛丼〉を使った時、自分のエールデッキの上から1枚を自分の〈白銀ノエル〉に送る。さらに、自分のステージに2ndホロメンがいるなら、自分のデッキを1枚引く。", //STAGESKILL
		"[ホロパワー:-2]<br>あふれる牛丼愛<br>[ターンに1回]自分のアーカイブのエール1枚を自分の〈白銀ノエル〉に送る。自分のアーカイブに〈牛丼〉が3枚以上あるなら、かわりに、自分のアーカイブのエール1~2枚を自分の〈白銀ノエル〉に割り振って送る。", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-004", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-004_OSR.png", //SRC
		"カエラ・コヴァルスキア", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"赤", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"TO THE FORGE NOW<br>[ターンに1回]自分の#カエラ'sアームズを持つツールを、〈カエラ・コヴァルスキア〉に付けた時、自分のデッキを2枚引く。", //STAGESKILL
		"[ホロパワー:-2]<br>レアアイテムを発見せよ!<br>[ターンに1回]自分のステージの#カエラ'sアームズを持つツール2枚をアーカイブする。この能力で2枚アーカイブしたなら、相手のDebut以外の[センターホロメンかコラボホロメン]に、特殊ダメージ100を与える。", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-005", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-005_OSR.png", //SRC
		"常闇トワ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"青", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"魔弾の射手<br>[ターンに1回]自分のセンターの〈常闇トワ〉は、アーツを使った後、そのホロメンが持つ異なるアーツ名のアーツをもう1回使える。", //STAGESKILL
		"[ホロパワー:-2]<br>とびっきりオーバーなショット<br>[ターンに1回]自分のパフォーマンスステップが終了する時に使える:このターンに自分の#歌を持つホロメンがアーツを使った回数1回につき、自分のデッキを1枚引く。", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-006", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-006_OSR.png", //SRC
		"綺々羅々ヴィヴィ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"紫", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"[ホロパワー:-2]<br>伝説の美(ヴィ)<br>[ターンに1回]自分のデッキを3枚引き、相手は、自身のデッキを2枚引く。", //SKILL
		"[ホロパワー:-3]<br>ナイヴィヴィ!イケヴィヴィ!カッコヴィヴィ!<br>[ゲームに1回]自分のセンターが2nd〈綺々羅々ヴィヴィ〉なら、お互いの[手札すべてとアーカイブのホロメンとサポートすべて]をデッキに戻してシャッフルする。そしてそれぞれのデッキを7枚引く。", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-007_OSR.png", //SRC
		"雪花ラミィ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"黄", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"至福のひととき<br>自分のステージの〈雪花ラミィ〉全員のアーツ+20。自分のアーカイブに#ラミィのお酒を持つサポートが5枚以上あるなら、かわりに、自分のステージの〈雪花ラミィ〉全員のアーツ+50。", //STAGESKILL
		"[ホロパワー:-2]<br>愛するものに囲まれて<br>[ターンに1回]自分のデッキから、#ラミィのお酒を持つサポート1~2枚を公開し、手札に加える。そしてデッキをシャッフルする。", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-008", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-008_C.png", //SRC
		"大空スバル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #トリ", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"白", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>カジュアルスバル<br>[ターンに1回]相手のターンで、このホロメンが1回に40以上のアーツダメージを受けた時、相手のセンターホロメンに特殊ダメージ30を与える。", //KEYWORD
		"白<br>ロング、似合うっスか?<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-009", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-009_U.png", //SRC
		"大空スバル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #トリ", //TAG
		"U", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"白", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ガーリースバル<br>自分が後攻で最初のターンなら、次の相手のターンの間、自分の〈大空スバル〉全員が1stホロメンから受けるアーツダメージ-100。", //KEYWORD
		"◇<br>柔らかな日差し<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-010_C.png", //SRC
		"大空スバル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #トリ", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"白", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>高まるテンション<br>自分のデッキを2枚引き、手札2枚を好きな順でデッキの下に戻す。", //KEYWORD
		"白◇<br>ここから盛り上がるっスよ!<br>30<br>相手のステージのツール1枚をアーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-011", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-011_C.png", //SRC
		"大空スバル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #トリ", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"白", //COLOR
		"180", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>雨中のお日様<br>[ターンに1回]相手のターンで、このホロメンが1回に100以上のアーツダメージを受けた時、自分のデッキを2枚引く。", //KEYWORD
		"白◇<br>雨にも負けず風にも負けず<br>40<br>自分のデッキを1枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-012", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-012_R.png", //SRC
		"大空スバル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #トリ", //TAG
		"R", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"白", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>BIG3懇親会 side S<br>自分の推しホロメンが〈大空スバル〉で、相手のホロパワーが2枚以上あるなら、自分のデッキの上から1枚をホロパワーにする。自分のブルームエフェクト「BIG3懇親会 side S」はターンに1回しか使えない。", //KEYWORD
		"白白◇<br>もつのおかわりください<br>80+<br>前の相手のターンに自分のホロメンがダウンしていたなら、このアーツ+50。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-013", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-013_U.png", //SRC
		"大空スバル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #トリ", //TAG
		"U", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"白", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ひよこお部屋着<br>自分のデッキから、[〈大空警察〉か〈スピード違反〉]1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"白◇<br>リラックスホリデー<br>100赤+50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-014", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-014_RR.png", //SRC
		"大空スバル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #トリ", //TAG
		"RR", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"白", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>それ、没収っスよ!<br>[ターンに1回]相手のターンで、このホロメンが1回に200以上のアーツダメージを受けた時、相手は、自身のセンターホロメンのエールすべてを好きな順でエールデッキの下に戻す。", //KEYWORD
		"白白白<br>沈まない太陽<br>160+紫+50<br>前の相手のターンに、ダウンしていた自分のホロメン1人につき、このアーツ+40。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-015", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-015_C.png", //SRC
		"轟はじめ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #ベイビー", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"白", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>たゆまぬダンストレーニング<br>自分のステージにホロメンが3人以上いるなら、このホロメンのバトンタッチに必要な無色-1。", //KEYWORD
		"白<br>軽やかなステップ<br>20+<br>このターンに自分のホロメンがバトンタッチしていたなら、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-016", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-016_U.png", //SRC
		"轟はじめ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #ベイビー", //TAG
		"U", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"白", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>はじめの負けん気<br>自分が後攻で最初のターンなら、自分のデッキから、バトンタッチに必要な無色が1つの〈轟はじめ〉2枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>先陣を切る!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-017", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-017_C.png", //SRC
		"轟はじめ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #ベイビー", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"白", //COLOR
		"160", //HP
		"1st", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>喧騒の中の密事<br>このホロメンが受けるアーツダメージ-30。", //KEYWORD
		"◇<br>待ち合わせの角で<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-018", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-018_C.png", //SRC
		"轟はじめ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #ベイビー", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"白", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>はじめのジャケット<br>[センターポジション限定]自分のデッキを2枚引く。", //KEYWORD
		"◇<br>おちょなびたふくそー<br>30+<br>[コラボポジション限定]このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-019", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-019_R.png", //SRC
		"轟はじめ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #ベイビー", //TAG
		"R", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"白", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>はじめの愛チャ<br>[バックポジション限定]自分のステージのホロメン1人を選ぶ。このターンの間、選んだホロメンのバトンタッチに必要な無色-2。", //KEYWORD
		"白<br>ぶんぶんばんちょー<br>40+<br>[センターポジション限定]このターンに自分のホロメンがバトンタッチしていたなら、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-020", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-020_U.png", //SRC
		"轟はじめ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #ベイビー", //TAG
		"U", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"白", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>奇想天外な盤面<br>このホロメンはリセットステップでお休みしない。", //KEYWORD
		"白<br>悟ればいいんだ!<br>60紫+50<br>[コラボポジション限定]このターンの間、自分のセンターホロメンのアーツに必要な白-1。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-021", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-021_RR.png", //SRC
		"轟はじめ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #ベイビー", //TAG
		"RR", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"白", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>ストイックダンサー<br>このホロメンが相手のホロメンをダウンさせた時、自分のデッキの上から1枚をホロパワーにする。", //KEYWORD
		"白白<br>尽きることなき情熱<br>80+赤+50<br>このターンに自分のホロメンがバトンタッチしていたなら、このアーツ+80。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-022", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-022_R.png", //SRC
		"角巻わため", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #ケモミミ #歌", //TAG
		"R", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"白", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>わためいとの楽園<br>相手のステージのホロメン1人を選ぶ。自分のホロパワーが10枚以上あるなら、このターンの間、選んだホロメンは2ndホロメンとしても扱う。", //KEYWORD
		"白白<br>花がきれいだねぇ<br>100+紫+50<br>自分のホロパワーが4枚以上あるなら、このアーツ+50。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-023", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-023_R.png", //SRC
		"ベスティア・ゼータ", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"R", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"白", //COLOR
		"220", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>ゴシックゼータ<br>このホロメンが相手のホロメンをダウンさせた時、自分の推しホロメンが〈ベスティア・ゼータ〉なら、サイコロを2回振る。出た目の合計数がお互いのライフの合計数と同じなら、相手のライフ-1。", //KEYWORD
		"白白◇<br>漆黒の諜報<br>120+<br>[センターポジション限定]このターンに自分の推しスキル「Good Luck, holoh3ro!」を使っていたなら、このアーツ+80。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP09-024", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-024_R.png", //SRC
		"響咲リオナ", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"R", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"白", //COLOR
		"240", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>照れ隠しの微笑<br>[センターポジション限定]自分の#FLOW GLOWを持つコラボホロメンのアーツに必要なエールの色すべてを無色にする。", //KEYWORD
		"白白<br>リーダーへのお返し<br>70+<br>[センターポジション限定]自分のステージに〈虎金妃笑虎〉と〈水宮枢〉と〈輪堂千速〉と〈綺々羅々ヴィヴィ〉がいるなら、このアーツ+100。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP09-025", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-025_C.png", //SRC
		"白銀ノエル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #お酒", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"緑", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>カジュアルノエル<br>自分の推しホロメンが推しステージスキルを持つなら、このホロメンのHP+20。", //KEYWORD
		"◇<br>今日はプライベート!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-026", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-026_U.png", //SRC
		"白銀ノエル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #お酒", //TAG
		"U", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"緑", //COLOR
		"140", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>マッスル・グレイス<br>自分が後攻で最初のターンなら、自分のデッキから、[Debut〈白銀ノエル〉と〈牛丼〉]1枚ずつを公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"緑<br>慈愛の鉄槌<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-027", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-027_C.png", //SRC
		"白銀ノエル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #お酒", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"緑", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>団長出陣!<br>このホロメンのHPが減っていないなら、このホロメンが1stホロメンから受けるアーツダメージ-50。", //KEYWORD
		"緑◇<br>優しくて力持ち!<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-028", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-028_C.png", //SRC
		"白銀ノエル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #お酒", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"緑", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ノエルの冒険<br>自分のデッキから、〈牛丼〉1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>白銀聖騎士団集合!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-029", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-029_R.png", //SRC
		"白銀ノエル", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #お酒", //TAG
		"R", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"緑", //COLOR
		"260", //HP
		"1st", //LEVEL
		"◇◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"緑緑◇<br>BIG3懇親会 side N<br>100<br>自分のデッキから、2nd〈白銀ノエル〉1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP09-030", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-030_U.png", //SRC
		"白銀ノエル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #お酒", //TAG
		"U", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"緑", //COLOR
		"220", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>白銀聖騎士団を背負う者<br>自分のアーカイブの〈牛丼〉1枚につき、自分のホロメン1人のHP10回復。", //KEYWORD
		"緑◇<br>頼もしき筋力<br>100+黄+50<br>自分のアーカイブの〈牛丼〉1枚につき、このアーツ+10。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-031", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-031_RR.png", //SRC
		"白銀ノエル", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #3期生 #お酒", //TAG
		"RR", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"緑", //COLOR
		"220", //HP
		"2nd", //LEVEL
		"◇◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>究極の牛丼道<br>[ターンに1回]このホロメンが〈牛丼〉の能力で回復するHP+100。", //KEYWORD
		"緑緑緑◇<br>牛丼は~飲み物!<br>10+青+50<br>自分の推しホロメンが〈白銀ノエル〉で、このホロメンの残りHPが200以上なら、このアーツ+200。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-032", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-032_C.png", //SRC
		"大神ミオ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ #料理", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"緑", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>黒髪のケモミミ少女<br>自分の手札の[マスコットかファン]1枚を公開し、デッキの上に戻せる:自分のエールデッキの上から1枚を自分の#ゲーマーズを持つホロメンに送る。", //KEYWORD
		"緑<br>いってみぉーん<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-033", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-033_U.png", //SRC
		"大神ミオ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ #料理", //TAG
		"U", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"緑", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>濡れ髪ミオしゃ<br>自分のデッキの上から1枚をアーカイブできる:アーカイブしたカードがサポートなら、自分のエールデッキの上から1枚を自分のホロメンに送る。", //KEYWORD
		"緑◇<br>火照る湯あみ<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-034", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-034_R.png", //SRC
		"大神ミオ", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ #料理", //TAG
		"R", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"緑", //COLOR
		"240", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ミオしゃの行く道<br>自分のアーカイブの[マスコットとファン]合計2枚を好きな順でデッキの上に戻せる:自分のホロメン1人のHP100回復。", //KEYWORD
		"緑緑◇<br>うちと一緒にいこう!<br>110", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP09-035", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-035_RR.png", //SRC
		"大神ミオ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ #料理", //TAG
		"RR", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"緑", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>癒しの空間<br>自分の推しホロメンが〈大神ミオ〉なら、自分のデッキを3枚引き、手札2枚を好きな順でデッキの上に戻す。", //KEYWORD
		"緑◇◇◇<br>料理は愛情<br>180+青+50<br>自分のデッキの上から2枚をアーカイブできる:自分のステージのホロメン1人を選ぶ。この能力でアーカイブしたサポート1枚につき、このターンの間、選んだホロメンのアーツ+30。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-036", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-036_R.png", //SRC
		"風真いろは", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #秘密結社holoX", //TAG
		"R", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"緑", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>百万一心<br>自分のステージの〈AZKi〉1人を選ぶ。自分のエールデッキから、選んだホロメンと同色のエール1枚を選んだホロメンに送る。そしてエールデッキをシャッフルする。", //KEYWORD
		"◇<br>助太刀、感謝でござる!<br>20+<br>自分のセンターの〈AZKi〉のエール1枚につき、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-037", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-037_R.png", //SRC
		"輪堂千速", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"R", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"緑", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>Fantastic Driver<br>このホロメンが相手のホロメンをダウンさせた時、自分の#FLOW GLOWを持つバックホロメン1人を選ぶ。選んだホロメンを含め重なっているホロメンすべてを手札に戻せる。", //KEYWORD
		"緑緑◇<br>Victory Feast<br>80+黄+50<br>自分の推しホロメンが〈輪堂千速〉なら、自分のステージのDebut以外のホロメン1人につき、このアーツ+30。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-038", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-038_C.png", //SRC
		"カエラ・コヴァルスキア", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"赤", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>Blacksmith<br>このホロメンにツールが付いているなら、自分のデッキを1枚引く。", //KEYWORD
		"赤<br>鍛冶にかける想い<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-039", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-039_U.png", //SRC
		"カエラ・コヴァルスキア", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"U", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"赤", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>Workaholic!<br>自分が後攻で最初のターンなら、自分のデッキから、ツール2枚を公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>資材集めはお任せ!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-040", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-040_C.png", //SRC
		"カエラ・コヴァルスキア", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"赤", //COLOR
		"180", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>クレーバーな仕事人<br>自分のアーカイブの#カエラ'sアームズを持つツール1枚を手札に戻せる。", //KEYWORD
		"赤<br>終わらぬ探求<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-041", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-041_C.png", //SRC
		"カエラ・コヴァルスキア", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"赤", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>美しき装いの職人<br>このホロメンに#カエラ'sアームズを持つツールが付いているなら、このホロメンのアーツに必要な赤-1。", //KEYWORD
		"赤<br>兼ね備えた冷静と熱意<br>30+<br>自分のBuzzホロメンか2ndホロメンに#カエラ'sアームズを持つツールが付いているなら、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-042", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-042_R.png", //SRC
		"カエラ・コヴァルスキア", //NAME
		"Buzzホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"R", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"赤", //COLOR
		"240", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>森の賢者<br>このホロメンが相手のホロメンをダウンさせた時、自分のアーカイブのホロメン1枚を手札に戻す。", //KEYWORD
		"赤赤<br>木立にひそむ神秘<br>70<br>自分のアーカイブの#カエラ'sアームズを持つツール1枚をこのホロメンに付ける。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンがダウンした時、自分のライフ-2", //EXTRA
		"" //BAN
		],
	[
		"hBP09-043", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-043_U.png", //SRC
		"カエラ・コヴァルスキア", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"U", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"赤", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>Happy Summer Days<br>自分のステージに#カエラ'sアームズを持つツールが2枚以上あるなら、自分のアーカイブのエール1枚を自分のホロメンに送る。", //KEYWORD
		"赤<br>Vacation on Islands<br>60黄+50<br>相手のコラボホロメンに特殊ダメージ30を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-044", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-044_RR.png", //SRC
		"カエラ・コヴァルスキア", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID3期生", //TAG
		"RR", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"赤", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>師から受け継ぎしもの<br>このホロメンにツールが付いているなら、このホロメンは、#カエラ'sアームズを持つツールをもう1枚まで付けられる。", //KEYWORD
		"赤赤<br>鍛冶屋の本懐<br>100+緑+50<br>このホロメンに#カエラ'sアームズを持つツールが付いているなら、このアーツ+60。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-045", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-045_R.png", //SRC
		"赤井はあと", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #料理", //TAG
		"R", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"赤", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>スイートはあちゃま<br>サイコロを1回振る。奇数なら、相手のセンターホロメンに特殊ダメージ30を与える。偶数なら、自分のデッキを2枚引く。", //KEYWORD
		"赤赤◇<br>おいしいお菓子を作る!<br>170黄+50<br>自分のアーカイブのDebut〈赤井はあと〉1枚をステージに出す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-046", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-046_U.png", //SRC
		"百鬼あやめ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #2期生 #シューター", //TAG
		"U", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"赤", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>鬼の戯れ<br>自分のエールデッキの上から1枚をアーカイブできる:自分のデッキから、Debut〈百鬼あやめ〉1枚をステージに出す。そしてデッキをシャッフルする。", //KEYWORD
		"赤<br>鬼の宴<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-047", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-047_C.png", //SRC
		"ハコス・ベールズ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #ケモミミ", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"赤", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>FUNNY RAT<br>自分のセンターが〈大空スバル〉なら、自分のデッキを1枚引く。", //KEYWORD
		"◇<br>風船はいかが?<br>20+<br>自分のステージに〈大空スバル〉がいるなら、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-048", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-048_U.png", //SRC
		"ハコス・ベールズ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #ケモミミ", //TAG
		"U", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"赤", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>CHAOTIC INVITATION<br>自分の推しホロメンが〈大空スバル〉なら、自分のデッキから、1st[〈大空スバル〉と〈ハコス・ベールズ〉]1枚ずつを公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>ボクと楽しもうよ!<br>30<br>サイコロを1回振る。奇数なら、相手のコラボホロメンに特殊ダメージ20を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-049", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-049_R.png", //SRC
		"ハコス・ベールズ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #ケモミミ", //TAG
		"R", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"赤", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>熱き取り調べ<br>自分の推しホロメンが〈大空スバル〉なら、このホロメンのアーツに必要な無色-3。", //KEYWORD
		"◇◇◇<br>しらばっくれるな!<br>80緑+50<br>自分の推しホロメンが〈大空スバル〉なら、自分のアーカイブの[〈大空スバル〉か〈ハコス・ベールズ〉]1枚を手札に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-050", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-050_RR.png", //SRC
		"ハコス・ベールズ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise #ケモミミ", //TAG
		"RR", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"赤", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>大空警察国際部代表<br>自分の推しホロメンが〈大空スバル〉なら、相手のバックホロメン1人を選ぶ。選んだホロメンと相手のコラボホロメンを交代させる。相手のコラボホロメンがいないなら、かわりに、選んだホロメンをコラボポジションに移動させる。", //KEYWORD
		"◇◇◇<br>ネズミの大捕り物<br>100+紫+50<br>自分のステージの〈大空スバル〉1人につき、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-051", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-051_C.png", //SRC
		"常闇トワ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #歌 #シューター", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"青", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>愛され系小悪魔<br>20", //ART1
		"青◇<br>こういうのもいいでしょ?<br>30<br>このホロメンのエール1枚を自分の#歌を持つバックホロメンに付け替えられる。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-052", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-052_U.png", //SRC
		"常闇トワ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #歌 #シューター", //TAG
		"U", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"青", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>配信終わりのひととき<br>自分が後攻で最初のターンなら、自分のエールデッキの上から1枚を自分の〈常闇トワ〉に送る。", //KEYWORD
		"◇<br>この後なにしよっか?<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-053", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-053_C.png", //SRC
		"常闇トワ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #歌 #シューター", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"青", //COLOR
		"180", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"青<br>ストリートトワ<br>30", //ART1
		"青◇◇<br>常闇眷属と過ごすひととき<br>80", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-054", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-054_C.png", //SRC
		"常闇トワ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #歌 #シューター", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"青", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>華麗なバイオレット<br>自分のエールデッキの上から1枚を自分の〈常闇トワ〉に送る。", //KEYWORD
		"◇<br>情熱のパレット<br>30<br>自分のステージに#歌を持つ2ndホロメンがいるなら、相手のホロメン1人に特殊ダメージ20を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-055", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-055_R.png", //SRC
		"常闇トワ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #歌 #シューター", //TAG
		"R", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"青", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"青<br>小悪魔のほほ笑み<br>20", //ART1
		"青◇<br>今、寝てたでしょ~?<br>50<br>このアーツがこのターンに使う2回目のアーツなら、このホロメンのエール1枚を自分の他の#歌を持つホロメンに付け替えられる。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-056", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-056_U.png", //SRC
		"常闇トワ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #歌 #シューター", //TAG
		"U", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"青", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>闘志あふれるファイター<br>40赤+50<br>自分のアーカイブのエール1枚を自分の#歌を持つホロメンに送る。", //ART1
		"青◇<br>研鑽の果ての一撃<br>50赤+50<br>このアーツがこのターンに使う2回目のアーツなら、自分のデッキの上から1枚をホロパワーにする。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-057", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-057_RR.png", //SRC
		"常闇トワ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #4期生 #歌 #シューター", //TAG
		"RR", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"青", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"青◇<br>魔界学校の優等生<br>70白+50<br>このアーツがこのターンに使う2回目のアーツなら、自分のデッキの上から4枚を見る。その中から、サポート1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"青◇◇<br>一人前の悪魔になるために<br>100白+50<br>このアーツがこのターンに使う3回目のアーツなら、相手のホロメン1人に特殊ダメージ50を与える。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-058", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-058_R.png", //SRC
		"猫又おかゆ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #ゲーマーズ #ケモミミ", //TAG
		"R", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"青", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ほろ酔いおかゆん<br>自分の推しホロメンが〈猫又おかゆ〉なら、自分のエールデッキの上から1枚を自分の〈猫又おかゆ〉に送る。", //KEYWORD
		"青<br>猫とまどろむ夜<br>30<br>相手のホロメン1人に特殊ダメージ10を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-059", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-059_C.png", //SRC
		"ムーナ・ホシノヴァ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #歌", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"青", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>月の歌い手<br>相手のターンで、自分の〈ムーナ・ホシノヴァ〉がダウンした時、自分のエールデッキの上から1枚をこのホロメン以外の自分の#ID1期生を持つバックホロメンに送る。自分のギフト「月の歌い手」はターンに1回しか使えない。", //KEYWORD
		"青<br>魂揺らすシャウト<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-060", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-060_U.png", //SRC
		"ムーナ・ホシノヴァ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #歌", //TAG
		"U", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"青", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>大人びた大学生<br>自分のデッキの上から3枚を見る。その中から、#ID1期生を持つホロメン1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //KEYWORD
		"青青<br>今日はお姉さんモード<br>50<br>相手のセンターホロメンとコラボホロメンに特殊ダメージ10を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-061", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-061_R.png", //SRC
		"ムーナ・ホシノヴァ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #歌", //TAG
		"R", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"青", //COLOR
		"180", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>月の女神<br>自分の推しホロメンが〈ムーナ・ホシノヴァ〉なら、自分のエールデッキの上から1枚をこのホロメンに送る。", //KEYWORD
		"青青青<br>月影照らす道標<br>80<br>このホロメンのエール2枚を自分の#ID1期生を持つバックホロメン1人に付け替える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-062", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-062_RR.png", //SRC
		"ムーナ・ホシノヴァ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #歌", //TAG
		"RR", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"青", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>夜を照らす光<br>このホロメンが相手のホロメンをダウンさせた時、自分のステージに#ID1期生を持つホロメンが5人以上いるなら、相手のホロメン1人に特殊ダメージ50を与える。", //KEYWORD
		"青青青青青<br>魅惑の佇まい<br>120+赤+50<br>自分の推しホロメンが〈ムーナ・ホシノヴァ〉なら、このホロメンの青エール5枚をアーカイブできる:自分のステージの#ID1期生を持つホロメン1人につき、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-063", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-063_R.png", //SRC
		"オーロ・クロニー", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Promise", //TAG
		"R", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"青", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>Student of Time<br>自分のデッキを下から1枚引く。自分のブルームエフェクト「Student of Time」はターンに1回しか使えない。", //KEYWORD
		"青<br>Let's Study Together!<br>30<br>自分のデッキから、[〈Boros〉か〈Kronies〉]1枚を自分の〈オーロ・クロニー〉に付ける。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-064", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-064_C.png", //SRC
		"綺々羅々ヴィヴィ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"紫", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"紫<br>もう離せへんで~<br>20+<br>相手の手札が4枚以上あるなら、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-065", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-065_U.png", //SRC
		"綺々羅々ヴィヴィ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"U", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"紫", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>キラキラなプレゼント<br>自分が後攻で最初のターンなら、自分のデッキから、〈綺々羅々ヴィヴィ〉2枚を公開し、手札に加える。そして自分のデッキをシャッフルする。相手は、自身のデッキを1枚引く。", //KEYWORD
		"◇<br>喜んでくれたらヴィヴィもうれしい!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-066", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-066_C.png", //SRC
		"綺々羅々ヴィヴィ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"紫", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ラッキッキーな呼び出し<br>このターンの間、このホロメンのアーツ+20。相手の手札が7枚以上あるなら、かわりに、このターンの間、自分のステージの〈綺々羅々ヴィヴィ〉全員のアーツ+20。", //KEYWORD
		"紫<br>買い物つきあってー!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-067", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-067_C.png", //SRC
		"綺々羅々ヴィヴィ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"紫", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>あまあまヴィヴィ<br>自分の推しホロメンが〈綺々羅々ヴィヴィ〉なら、自分のデッキを2枚引き、相手は、自身のデッキを1枚引く。自分のブルームエフェクト「あまあまヴィヴィ」はターンに1回しか使えない。", //KEYWORD
		"紫◇<br>早くこっちに来て~<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-068", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-068_R.png", //SRC
		"綺々羅々ヴィヴィ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"R", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"紫", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"紫<br>コスメへのこだわり<br>40", //ART1
		"紫紫<br>これ、試してみようかな<br>60<br>このホロメンに〈メイクアップ〉が付いているなら、自分のデッキから#FLOW GLOWを持つホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-069", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-069_U.png", //SRC
		"綺々羅々ヴィヴィ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"U", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"紫", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>12人目の選手<br>相手の手札が7枚以上あるなら、このホロメンが受けるアーツダメージ-50。", //KEYWORD
		"紫◇<br>ヴィヴィはディフェンス推しやで!<br>100緑+50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-070", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-070_RR.png", //SRC
		"綺々羅々ヴィヴィ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"RR", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"紫", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>ストロングコミュニケーター<br>[センターポジション限定]相手の手札が7枚以上あるなら、このホロメンのアーツに必要な無色-2。", //KEYWORD
		"紫◇◇<br>ヴィヴェイシャスヴィジョン<br>120+黄+50<br>相手の手札が7枚以上あるなら、このアーツ+70。相手の手札が10枚以上あるなら、かわりに、このアーツ+100。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-071", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-071_R.png", //SRC
		"AZKi", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #0期生 #歌", //TAG
		"R", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"紫", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>開拓の旅路を歩む少女<br>自分のステージの〈風真いろは〉1人を選ぶ。このターンの間、自分のホロパワー1枚につき、選んだホロメンのアーツ+10。", //KEYWORD
		"◇<br>輝く出会い<br>40<br>自分のステージに〈風真いろは〉がいるなら、自分のデッキを1枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-072", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-072_R.png", //SRC
		"クレイジー・オリー", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID2期生 #語学", //TAG
		"R", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"紫", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ダンス・マカブル<br>このターンに自分のホロメンがアーカイブからBloomしていたなら、自分のデッキを2枚引く。自分のブルームエフェクト「ダンス・マカブル」はターンに1回しか使えない。", //KEYWORD
		"紫<br>青き花吹雪の祝福<br>30+<br>このターンに自分のホロメンがアーカイブからBloomしていたなら、このアーツ+30。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-073", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-073_C.png", //SRC
		"ネリッサ・レイヴンクロフト", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #歌 #トリ", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"紫", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>歌に乗せる願い<br>[センターポジション限定]自分のホロパワーが2枚以上あるなら、自分の〈ネリッサ・レイヴンクロフト〉全員が受けるアーツダメージ-30。", //KEYWORD
		"◇<br>魔力の調べ<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-074", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-074_U.png", //SRC
		"ネリッサ・レイヴンクロフト", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #歌 #トリ", //TAG
		"U", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"紫", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>魔人の秘儀<br>自分のアーカイブの#Adventを持つ[Debutホロメンか1stホロメン]1枚を手札に戻せる。", //KEYWORD
		"◇◇<br>秘儀の加護<br>50+<br>このアーツの対象が1st以上のホロメンなら、このアーツ+50。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-075", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-075_R.png", //SRC
		"ネリッサ・レイヴンクロフト", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #歌 #トリ", //TAG
		"R", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"紫", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>魔人のオフモード<br>[センターポジション限定]自分の推しスキルを使った時、このターンの間、自分のコラボの〈ネリッサ・レイヴンクロフト〉のアーツに必要な紫-1。", //KEYWORD
		"紫<br>安らぎの歌<br>40<br>自分の推しホロメンが〈ネリッサ・レイヴンクロフト〉なら、自分のデッキを1枚引き、自分の手札1枚をホロパワーにする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-076", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-076_RR.png", //SRC
		"ネリッサ・レイヴンクロフト", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#EN #Advent #歌 #トリ", //TAG
		"RR", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"紫", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>魔人の臥所<br>自分のホロパワー1~3枚をアーカイブできる:アーカイブしたホロパワー1枚につき、このターンの間、自分のステージの#歌を持つホロメン全員のアーツ+30。", //KEYWORD
		"紫紫◇<br>妖艶なる音色<br>140緑+50<br>このアーツで相手のホロメンをダウンさせた時、自分のアーカイブの〈ネリッサ・レイヴンクロフト〉1枚を手札に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-077", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-077_C.png", //SRC
		"雪花ラミィ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ハーフエルフ #お酒", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"黄", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>カジュアルラミィ<br>サイコロを1回振る。6なら、このターンの間、このホロメンのアーツ+20。1なら、このホロメンをお休みさせる。", //KEYWORD
		"黄<br>待った?<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-078", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-078_U.png", //SRC
		"雪花ラミィ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ハーフエルフ #お酒", //TAG
		"U", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"黄", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>熱を帯びた瞳<br>自分が後攻で最初のターンなら、自分のデッキを3枚引き、手札1枚をアーカイブする。アーカイブしたカードが#ラミィのお酒を持たないなら、さらに自分の手札1枚をアーカイブする。", //KEYWORD
		"◇<br>晩酌のお誘い<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-079", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-079_C.png", //SRC
		"雪花ラミィ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ハーフエルフ #お酒", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"黄", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>ねぽらぼのら担当<br>自分のデッキの上から5枚を見る。その中から、#ラミィのお酒を持つサポート1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //KEYWORD
		"◇<br>令嬢のウィンク<br>30<br>自分のサポートが付いているホロメンがいるなら、自分のデッキを1枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-080", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-080_C.png", //SRC
		"雪花ラミィ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ハーフエルフ #お酒", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"黄", //COLOR
		"190", //HP
		"1st", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>やきもちユニーリア<br>自分のアーカイブのエール1枚を自分の#お酒を持つホロメンに送る。", //KEYWORD
		"◇<br>ラミィしか愛せないんじゃないの?<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-081", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-081_R.png", //SRC
		"雪花ラミィ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ハーフエルフ #お酒", //TAG
		"R", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"黄", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>BIG3懇親会 side L<br>自分のアーカイブの#ラミィのお酒を持つサポートが1枚以下なら、このホロメンのアーツに必要な無色+1。", //KEYWORD
		"黄黄<br>んー! うますぎるー!<br>60<br>このホロメンのエール2枚をアーカイブできる:相手のDebut以外のホロメン1人に特殊ダメージ40を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-082", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-082_U.png", //SRC
		"雪花ラミィ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ハーフエルフ #お酒", //TAG
		"U", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"黄", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>トレーニング完了<br>自分のアーカイブに#ラミィのお酒を持つサポートがあるなら、自分のエールデッキの上から1枚を自分の〈雪花ラミィ〉に送る。", //KEYWORD
		"黄◇◇<br>この後は至福の一杯で<br>130青+50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-083", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-083_RR.png", //SRC
		"雪花ラミィ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #ハーフエルフ #お酒", //TAG
		"RR", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"黄", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>顔が肝臓<br>自分のアーカイブの#ラミィのお酒を持つサポートが4枚以下なら、このホロメンのアーツに必要な無色+2。", //KEYWORD
		"黄<br>酒、酒、つまみ、酒、酒、酒!<br>160±白+50<br>サイコロを1回振る。6なら、このアーツ+100。1なら、このアーツ-100。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-084", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-084_C.png", //SRC
		"夏色まつり", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #シューター", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"黄", //COLOR
		"110", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>サプライズなプレゼント<br>自分の手札のLIMITEDのサポート1枚をアーカイブできる:自分のデッキから、Debut〈夏色まつり〉1~2枚をステージに出す。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>リボン、うれしいな<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-085", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-085_U.png", //SRC
		"夏色まつり", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #シューター", //TAG
		"U", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"黄", //COLOR
		"140", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>授業中にこっそり……<br>自分の推しホロメンが〈夏色まつり〉なら、自分のアーカイブのLIMITEDのサポート1枚をデッキの下に戻せる:自分のステージの〈夏色まつり〉1人を選ぶ。このターンの間、選んだホロメンのアーツ+30。", //KEYWORD
		"黄◇<br>かわいく描けたから見てよ~<br>50", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-086", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-086_R.png", //SRC
		"夏色まつり", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #シューター", //TAG
		"R", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"黄", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>おまつり騒ぎ<br>自分の推しホロメンが〈夏色まつり〉なら、自分のデッキの上から5枚を見る。その中から、LIMITEDのサポート1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //KEYWORD
		"黄<br>太鼓でわっしょーい!<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-087", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-087_RR.png", //SRC
		"夏色まつり", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #1期生 #シューター", //TAG
		"RR", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"黄", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>あざとい清楚担当<br>自分の推しホロメンが黄の〈夏色まつり〉で、自分のステージのホロメン全員が〈夏色まつり〉なら、自分のホロパワーの上から1枚をアーカイブできる:このターンの間、自分が使えるLIMITEDのサポートの枚数は2枚になる。", //KEYWORD
		"黄<br>夏色まつりは清楚だよなぁ!?<br>60+白+50<br>自分のアーカイブにLIMITEDのサポートが5枚以上あるなら、このアーツ+60。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-088", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-088_R.png", //SRC
		"桃鈴ねね", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#JP #5期生 #歌 #絵", //TAG
		"R", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"黄", //COLOR
		"180", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>キミと二度寝<br>自分の推しホロメンが〈桃鈴ねね〉なら、このホロメンは1回に200以上のアーツダメージを受けない。", //KEYWORD
		"黄黄<br>布団にもぐりこんじゃうぞ<br>100青+50<br>自分のアーカイブのエールを自分の#5期生を持つホロメン1~2人に1枚ずつ送る。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-089", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-089_R.png", //SRC
		"アユンダ・リス", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#ID #ID1期生 #ケモミミ #歌", //TAG
		"R", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"黄", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>この情熱が私達!<br>自分のステージに[緑と青と黄]エールがあるなら、自分の#ID1期生を持つホロメン1人を選ぶ。このターンの間、選んだホロメンのアーツ+30。", //KEYWORD
		"黄◇<br>世界に響く美声<br>50<br>自分の推しホロメンの色が緑か青か黄なら、自分のエールデッキの上から1枚を自分の#ID1期生を持つホロメンに送る。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-090", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-090_C.png", //SRC
		"コラボパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のホロパワー1枚をアーカイブしなければ使えない。<br><br>自分のデッキから、コラボエフェクトを持つ、自分の推しホロメンと同じカード名のホロメン1枚を公開し、手札に加える。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-091", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-091_U.png", //SRC
		"あずいろ BESTIE DAYS", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の推しホロメンが〈AZKi〉か〈風真いろは〉で、前の相手のターンに自分のホロメンがダウンしていなければ使えない。<br><br>自分のデッキから、1st[〈AZKi〉と〈風真いろは〉]1枚ずつをステージに出す。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP09-092", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-092_C.png", //SRC
		"雨の日ヴィヴィ", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の推しホロメンが〈綺々羅々ヴィヴィ〉でなければ使えない。<br><br>お互いそれぞれのデッキを2枚引く。その後、相手の手札が7枚以上あるなら、このターンの間、自分のステージの〈綺々羅々ヴィヴィ〉全員のアーツ+30。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP09-093", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-093_C.png", //SRC
		"応援するホロリス", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のステージのエール1~2枚を選び、自分のホロメンに割り振って付け替える。その後、自分のエールが付いているホロメンが4人以上いるなら、自分のアーカイブのエール1枚を自分のホロメンに送る。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-094", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-094_U.png", //SRC
		"大空警察", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の推しホロメンが〈大空スバル〉で、前の相手のターンに自分のホロメンがダウンしていなければ使えない。<br><br>相手のバックホロメン1人を選ぶ。選んだホロメンをお休みさせる。そのホロメンは、次の相手のリセットステップでアクティブにならない。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP09-095", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-095_C.png", //SRC
		"君に乾杯", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"#ラミィのお酒", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の推しホロメンが〈雪花ラミィ〉でなければ使えない。<br><br>相手のセンターホロメンかコラボホロメンを選ぶ。選んだホロメンに特殊ダメージ10を与える。自分のアーカイブに〈君に乾杯〉が2枚以上あるなら、かわりに、選んだホロメンに特殊ダメージ40を与える。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"自分の〈君に乾杯〉はターンに1回しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP09-096", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-096_U.png", //SRC
		"コンコ コンコンコ コンコンコン", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のステージの#ReGLOSSを持つホロメン1人を選ぶ。このターンの間、選んだホロメンのバトンタッチに必要な無色-1。その後、自分のアーカイブのエール1枚を自分のバックの〈轟はじめ〉に送る。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-097", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-097_U.png", //SRC
		"コンビプレイ", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを2枚引く。その後、自分のステージのエール1枚をエールデッキの下に戻し、自分のエールデッキから、エール1枚を自分のホロメンに送る。そしてエールデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP09-098", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-098_C.png", //SRC
		"スイカバブル", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを4枚引く。その後、自分のアーカイブにLIMITEDのサポートがあるなら、自分の手札4枚を好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP09-099", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-099_C.png", //SRC
		"スピード違反", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の推しホロメンが〈大空スバル〉で、自分のステージのエールの枚数が相手より少ない時にしか使えない。<br><br>自分のアーカイブのエール2枚を、自分のホロメン1人に送る。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-100", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-100_U.png", //SRC
		"ノエルの特盛牛丼", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"#食べ物", //TAG
		"U", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のステージの〈白銀ノエル〉1人を選ぶ。このターンの間、選んだホロメンのアーツ+10。さらに、選んだホロメンがBuzzホロメンか2ndホロメンなら、そのホロメンのHP50回復。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このイベントは〈牛丼〉としても扱う", //EXTRA
		"" //BAN
		],
	[
		"hBP09-101", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-101_U.png", //SRC
		"バカ!変態!うるさーい!もう知らなーい!", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の推しホロメンが〈常闇トワ〉でなければ使えない。<br><br>相手のセンターホロメンに特殊ダメージ20を与える。その後、このターンの間、自分の〈常闇トワ〉の3回目のアーツは、相手のDebut以外のバックホロメンも対象にできる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP09-102", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-102_C.png", //SRC
		"ばんちょーダンス", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の推しホロメンが〈轟はじめ〉でなければ使えない。<br><br>自分のデッキの上から2枚をホロパワーにする。その後、自分のホロパワーを見る。その中から1~2枚を手札に加える。そしてホロパワーをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP09-103", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-103_C.png", //SRC
		"変な動き", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の推しホロメンが〈白銀ノエル〉でなければ使えない。<br><br>自分のアーカイブの[〈白銀ノエル〉と〈牛丼〉]1枚ずつを手札に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP09-104", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-104_C.png", //SRC
		"ホロライブ体力王決定戦", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このターンの間、自分のステージの残りHPが最も高いホロメン全員のアーツ+30。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP09-105", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-105_U.png", //SRC
		"BIG3", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の推しホロメンが〈大空スバル〉か〈白銀ノエル〉か〈雪花ラミィ〉でなければ使えない。<br><br>自分のデッキを2枚引く。その後、自分のデッキの上から3枚を見る。その中から、自分の推しホロメンと同じカード名のホロメン1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP09-106", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-106_C.png", //SRC
		"カエラが作ったホロシールド", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"#カエラ'sアームズ", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このツールが付いている[Buzzか2nd]の〈カエラ・コヴァルスキア〉のHP+40。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-107", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-107_U.png", //SRC
		"カエラが作ったホロソード", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"#カエラ'sアームズ", //TAG
		"U", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このツールが付いている[Buzzか2nd]の〈カエラ・コヴァルスキア〉のアーツ+40。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-108", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-108_C.png", //SRC
		"常闇トワのブレイクマイク", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このツールが付いている〈常闇トワ〉のアーツ+20。<br><br>◆2nd〈常闇トワ〉に付いていたら能力追加<br>このホロメンに付いている青エールすべては、紫エールとしても扱う。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-109", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-109_U.png", //SRC
		"メイクアップ", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"", //TAG
		"U", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このツールが付いている〈綺々羅々ヴィヴィ〉のアーツ+20。<br><br>◆1st以上の〈綺々羅々ヴィヴィ〉に付いていたら能力追加<br>[センターポジション限定]自分のパフォーマンスステップが終了する時、このターンにBloomした#FLOW GLOWを持つホロメン1人を、自分の手札のホロメンを使ってもう1回Bloomできる。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-110", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-110_U.png", //SRC
		"雪夜月", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"#ラミィのお酒", //TAG
		"U", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◆〈雪花ラミィ〉に付いていたら能力追加<br>自分のパフォーマンスステップが終了する時、このターンにこのホロメンがアーツを使っていたなら、このホロメンに付いている〈雪夜月〉1枚をアーカイブし、自分のデッキを1枚引く。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP09-111", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hBP09-111_C.png", //SRC
		"Pemaloe", //NAME
		"サポート", //TYPE
		"ファン", //TYPE2
		"", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"相手のターンで、このファンが付いているホロメンがダウンした時、このファンが付いているホロメンのエール1枚を自分の他のホロメンに付け替える。<br><br>このファンは、自分の〈カエラ・コヴァルスキア〉だけに付けられ、1人につき何枚でも付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD05-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hSD05-002_C_02.png", //SRC
		"轟はじめ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #ReGLOSS #ベイビー", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"白", //COLOR
		"100", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>ぶんぶんぶーん!<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hSD10-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP09/hSD10-007_C_02.png", //SRC
		"綺々羅々ヴィヴィ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#DEV_IS #FLOW GLOW", //TAG
		"C", //RARE
		"ブースターパック「ボリュームヴォルテックス」", //PRODUCT
		"紫", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"◇<br>ん〜〜〜〜〜ッヴィヴィ〜!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hSD14-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD14-010_C_03.png", //SRC
		"holoAN", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ アソビ★まわり隊！推し 百灯キョーコ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを3枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD20-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD20-001_OSR.png", //SRC
		"百灯キョーコ", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"スタートデッキ アソビ★まわり隊！推し 百灯キョーコ", //PRODUCT
		"赤", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"広がる情熱<br>自分のホロメンがコラボした時、自分のセンターが〈百灯キョーコ〉なら、自分のエールデッキの上から1枚を自分のコラボホロメンに送る。", //STAGESKILL
		"[ホロパワー:-3]<br>ヒーローポリス疾走!<br>[ターンに1回]相手のDebut以外の[センターホロメンとコラボホロメン]に、自分のステージのエール1枚につき、特殊ダメージ10を与える。", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD20-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD20-002_C.png", //SRC
		"百灯キョーコ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#アソビ★まわり隊！", //TAG
		"C", //RARE
		"スタートデッキ アソビ★まわり隊！推し 百灯キョーコ", //PRODUCT
		"赤", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"赤<br>笑顔にさせちゃっていいですか!??<br>20+<br>[センターポジション限定]自分のステージにエールが2枚以上あるなら、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hSD20-003", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD20-003_U.png", //SRC
		"百灯キョーコ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#アソビ★まわり隊！", //TAG
		"U", //RARE
		"スタートデッキ アソビ★まわり隊！推し 百灯キョーコ", //PRODUCT
		"赤", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>即集合!<br>自分が後攻で最初のターンなら、自分のデッキから、[#アソビ★まわり隊!を持つDebutホロメンと1st〈百灯キョーコ〉]1枚ずつを公開し、手札に加える。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>ドンチャン大騒ぎの始まり<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD20-004", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD20-004_C.png", //SRC
		"百灯キョーコ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#アソビ★まわり隊！", //TAG
		"C", //RARE
		"スタートデッキ アソビ★まわり隊！推し 百灯キョーコ", //PRODUCT
		"赤", //COLOR
		"180", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"赤◇<br>出勤準備完了!<br>60", //ART1
		"赤◇◇◇<br>拡声器いらずのビッグボイス<br>140", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD20-005", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD20-005_U.png", //SRC
		"百灯キョーコ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#アソビ★まわり隊！", //TAG
		"U", //RARE
		"スタートデッキ アソビ★まわり隊！推し 百灯キョーコ", //PRODUCT
		"赤", //COLOR
		"150", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>差し伸べる手<br>自分のステージの#アソビ★まわり隊!を持つホロメン1人を選ぶ。このターンの間、選んだホロメンのアーツ+20。", //KEYWORD
		"◇<br>考えるより先に動く<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD20-006", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD20-006_R.png", //SRC
		"百灯キョーコ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#アソビ★まわり隊！", //TAG
		"R", //RARE
		"スタートデッキ アソビ★まわり隊！推し 百灯キョーコ", //PRODUCT
		"赤", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>誰にだって手を伸ばす!<br>自分のステージのエール1枚をアーカイブできる:自分のアーカイブの#アソビ★まわり隊!を持つホロメン1枚を手札に戻す。", //KEYWORD
		"赤◇<br>渦巻くハイテンション<br>50+<br>自分のステージにエールが6枚以上あるなら、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD20-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD20-007_RR.png", //SRC
		"百灯キョーコ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#アソビ★まわり隊！", //TAG
		"RR", //RARE
		"スタートデッキ アソビ★まわり隊！推し 百灯キョーコ", //PRODUCT
		"赤", //COLOR
		"190", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>情熱系ヒーローポリス<br>[センターポジション限定]自分のコラボホロメンのアーツ+20。", //KEYWORD
		"赤赤◇<br>「最強」担当<br>150+緑+50<br>自分のステージにエールが6枚以上あるなら、このアーツ+50。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD20-008", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD20-008_C.png", //SRC
		"宙科そぴあ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#アソビ★まわり隊！", //TAG
		"C", //RARE
		"スタートデッキ アソビ★まわり隊！推し 百灯キョーコ", //PRODUCT
		"青", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>夢は弾けるビッグバン!<br>相手のターンで、このホロメンがダウンした時、自分のデッキを1枚引く。", //KEYWORD
		"◇<br>全部この目で確かめにいくよ!<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hSD20-009", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD20-009_U.png", //SRC
		"宙科そぴあ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#アソビ★まわり隊！", //TAG
		"U", //RARE
		"スタートデッキ アソビ★まわり隊！推し 百灯キョーコ", //PRODUCT
		"青", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>面白さの探求<br>自分のステージに#アソビ★まわり隊!を持つホロメンが3人以上いるなら、このホロメンのエール1枚をアーカイブできる:自分のデッキを2枚引く。", //KEYWORD
		"◇<br>抑えきれない知的好奇心<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD20-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD20-010_R.png", //SRC
		"宙科そぴあ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#アソビ★まわり隊！", //TAG
		"R", //RARE
		"スタートデッキ アソビ★まわり隊！推し 百灯キョーコ", //PRODUCT
		"青", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>仲間を探すぞ~!<br>自分のデッキの上から3枚を見る。その中から、#アソビ★まわり隊!を持つホロメン1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //KEYWORD
		"青◇<br>面白いもの見つけたよ!<br>50<br>このホロメンのエール1枚を自分の他の#アソビ★まわり隊!を持つホロメンに付け替えられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD20-011", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD20-011_RR.png", //SRC
		"宙科そぴあ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#アソビ★まわり隊！", //TAG
		"RR", //RARE
		"スタートデッキ アソビ★まわり隊！推し 百灯キョーコ", //PRODUCT
		"青", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>(自称)天才宇宙飛行士<br>自分のアーカイブのエール2枚を自分の#アソビ★まわり隊!を持つホロメン1人に送れる。", //KEYWORD
		"青◇<br>「ひらめき」担当<br>80+白+50<br>このホロメンのエール1~3枚をアーカイブできる:アーカイブしたエール1枚につき、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD20-012", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD20-012_U.png", //SRC
		"アソビ★まわり隊!", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"スタートデッキ アソビ★まわり隊！推し 百灯キョーコ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、#アソビ★まわり隊!を持つホロメンを好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD20-013", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD20-013_U.png", //SRC
		"ぐるぐるTIME!", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"スタートデッキ アソビ★まわり隊！推し 百灯キョーコ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のステージのホロメン全員が#アソビ★まわり隊!を持つホロメンでなければ使えない。<br><br>相手のバックホロメン1人を選ぶ。選んだホロメンと相手のセンターホロメンを交代させる。その後、相手と勝敗が決まるまでじゃんけんする。自分が勝ったなら、自分のデッキを3枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD20-014", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD20-014_U.png", //SRC
		"百灯キョーコの拡声器", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"", //TAG
		"U", //RARE
		"スタートデッキ アソビ★まわり隊！推し 百灯キョーコ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このツールが付いている〈百灯キョーコ〉のアーツ+20。<br><br>◆1st以上の〈百灯キョーコ〉に付いていたら能力追加<br>このホロメンが相手のホロメンをダウンさせた時、自分のアーカイブのエール1枚を自分の#アソビ★まわり隊!を持つバックホロメンに送れる。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD21-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD21/hSD21-001_OSR.png", //SRC
		"熱千めら", //NAME
		"推しホロメン", //TYPE
		"", //TYPE2
		"", //TAG
		"OSR", //RARE
		"スタートデッキ アソビ★まわり隊！推し 熱千めら", //PRODUCT
		"紫", //COLOR
		"5", //HP
		"", //LEVEL
		"", //BATON
		"サラマンダーの恩返し<br>自分のホロメンがコラボした時、自分のセンターが〈熱千めら〉なら、自分のデッキを1枚引き、手札1枚をアーカイブする。", //STAGESKILL
		"[ホロパワー:-2]<br>ご利益じゃ!<br>[ターンに1回]自分のステージのホロメン1人を選ぶ。自分のアーカイブのギフトを持つホロメン1枚につき、このターンの間、選んだホロメンのアーツ+10。さらに、選んだホロメンが〈熱千めら〉なら、そのホロメンのアーツに必要な無色-1。", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD21-002", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD21/hSD21-002_C.png", //SRC
		"熱千めら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#アソビ★まわり隊！", //TAG
		"C", //RARE
		"スタートデッキ アソビ★まわり隊！推し 熱千めら", //PRODUCT
		"紫", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>防火対策 基礎!<br>このホロメンが受けるアーツダメージ-10。", //KEYWORD
		"◇<br>火の用心じゃ~!<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hSD21-003", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD21/hSD21-003_U.png", //SRC
		"熱千めら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#アソビ★まわり隊！", //TAG
		"U", //RARE
		"スタートデッキ アソビ★まわり隊！推し 熱千めら", //PRODUCT
		"紫", //COLOR
		"130", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>炎を鎮める不思議な力<br>自分が後攻で最初のターンなら、自分のデッキから、ギフトを持つ〈熱千めら〉2枚を公開する。その中から1枚を手札に加え、残ったカードをアーカイブする。そしてデッキをシャッフルする。", //KEYWORD
		"◇<br>響く拍子木<br>20", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD21-004", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD21/hSD21-004_C.png", //SRC
		"熱千めら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#アソビ★まわり隊！", //TAG
		"C", //RARE
		"スタートデッキ アソビ★まわり隊！推し 熱千めら", //PRODUCT
		"紫", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>防火対策 応用!<br>このホロメンが受けるアーツダメージ-20。", //KEYWORD
		"紫<br>元気な頑張り屋<br>30<br>自分のデッキを1枚引き、手札1枚をアーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD21-005", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD21/hSD21-005_U.png", //SRC
		"熱千めら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#アソビ★まわり隊！", //TAG
		"U", //RARE
		"スタートデッキ アソビ★まわり隊！推し 熱千めら", //PRODUCT
		"紫", //COLOR
		"170", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>ハジけるアソビの渦<br>自分のアーカイブにギフトを持つホロメンが3枚以上あるなら、相手のセンターホロメンかコラボホロメンに特殊ダメージ20を与える。", //KEYWORD
		"紫<br>最高の非日常へ<br>40", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD21-006", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD21/hSD21-006_R.png", //SRC
		"熱千めら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#アソビ★まわり隊！", //TAG
		"R", //RARE
		"スタートデッキ アソビ★まわり隊！推し 熱千めら", //PRODUCT
		"紫", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>ご利益パワー<br>このホロメンがダウンした時、このホロメンのエール1~2枚を選び、自分の他のホロメンに割り振って付け替えられる。", //KEYWORD
		"紫◇<br>火消しの本領発揮じゃ!<br>60", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD21-007", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD21/hSD21-007_RR.png", //SRC
		"熱千めら", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#アソビ★まわり隊！", //TAG
		"RR", //RARE
		"スタートデッキ アソビ★まわり隊！推し 熱千めら", //PRODUCT
		"紫", //COLOR
		"210", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>火消しのサラマンダー<br>このホロメンがダウンした時、自分のデッキを2枚引く。", //KEYWORD
		"紫◇<br>「ご利益」担当<br>100+黄+50<br>自分のアーカイブにギフトを持つホロメンが3枚以上あるなら、このアーツ+50。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD21-008", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD21/hSD21-008_U.png", //SRC
		"熱千めらの拍子木", //NAME
		"サポート", //TYPE
		"ツール", //TYPE2
		"", //TAG
		"U", //RARE
		"スタートデッキ アソビ★まわり隊！推し 熱千めら", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このツールが付いている〈熱千めら〉のアーツ+20。<br><br>◆1st以上の〈熱千めら〉に付いていたら能力追加<br>このホロメンが相手のホロメンをダウンさせた時、自分のデッキを1枚引き、手札1枚をアーカイブする。<br><br>ツールは、自分のホロメン1人につき1枚だけ付けられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP01-104", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-104_C.png", //SRC
		"ふつうのパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ アソビ★まわり隊！推し 百灯キョーコ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキから、Debutホロメン1枚を公開し、ステージに出す。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-074", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-074_C.png", //SRC
		"フレンドリーパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ アソビ★まわり隊！推し 百灯キョーコ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキから、エクストラ「このホロメンはデッキに何枚でも入れられる」を持つDebutホロメン1~2枚を公開し、ステージに出す。そしてデッキをシャッフルする。Debutホロメンを2枚出したなら、さらに、自分の手札1枚をデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD01-017", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-017_C.png", //SRC
		"マネちゃん", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ アソビ★まわり隊！推し 百灯キョーコ", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに1枚以上なければ使えない。<br><br>自分の手札すべてをデッキに戻してシャッフルする。そして自分のデッキを5枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hY03-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY03-001_C.png", //SRC
		"赤エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ アソビ★まわり隊！推し 百灯キョーコ", //PRODUCT
		"赤", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hY04-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY04-001_C.png", //SRC
		"青エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"", //RARE
		"スタートデッキ アソビ★まわり隊！推し 百灯キョーコ", //PRODUCT
		"青", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD20-008", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD20-008_C.png", //SRC
		"宙科そぴあ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#アソビ★まわり隊！", //TAG
		"C", //RARE
		"スタートデッキ アソビ★まわり隊！推し 熱千めら", //PRODUCT
		"青", //COLOR
		"120", //HP
		"Debut", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ギフト<br>夢は弾けるビッグバン!<br>相手のターンで、このホロメンがダウンした時、自分のデッキを1枚引く。", //KEYWORD
		"◇<br>全部この目で確かめにいくよ!<br>10", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"このホロメンはデッキに何枚でも入れられる", //EXTRA
		"" //BAN
		],
	[
		"hSD20-009", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD20-009_U.png", //SRC
		"宙科そぴあ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#アソビ★まわり隊！", //TAG
		"U", //RARE
		"スタートデッキ アソビ★まわり隊！推し 熱千めら", //PRODUCT
		"青", //COLOR
		"160", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>面白さの探求<br>自分のステージに#アソビ★まわり隊!を持つホロメンが3人以上いるなら、このホロメンのエール1枚をアーカイブできる:自分のデッキを2枚引く。", //KEYWORD
		"◇<br>抑えきれない知的好奇心<br>30", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD20-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD20-010_R.png", //SRC
		"宙科そぴあ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#アソビ★まわり隊！", //TAG
		"R", //RARE
		"スタートデッキ アソビ★まわり隊！推し 熱千めら", //PRODUCT
		"青", //COLOR
		"130", //HP
		"1st", //LEVEL
		"◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"ブルームエフェクト<br>仲間を探すぞ~!<br>自分のデッキの上から3枚を見る。その中から、#アソビ★まわり隊!を持つホロメン1枚を公開し、手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //KEYWORD
		"青◇<br>面白いもの見つけたよ!<br>50<br>このホロメンのエール1枚を自分の他の#アソビ★まわり隊!を持つホロメンに付け替えられる。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD20-011", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD20-011_RR.png", //SRC
		"宙科そぴあ", //NAME
		"ホロメン", //TYPE
		"", //TYPE2
		"#アソビ★まわり隊！", //TAG
		"RR", //RARE
		"スタートデッキ アソビ★まわり隊！推し 熱千めら", //PRODUCT
		"青", //COLOR
		"200", //HP
		"2nd", //LEVEL
		"◇◇", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"コラボエフェクト<br>(自称)天才宇宙飛行士<br>自分のアーカイブのエール2枚を自分の#アソビ★まわり隊!を持つホロメン1人に送れる。", //KEYWORD
		"青◇<br>「ひらめき」担当<br>80+白+50<br>このホロメンのエール1~3枚をアーカイブできる:アーカイブしたエール1枚につき、このアーツ+20。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD20-012", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD20-012_U.png", //SRC
		"アソビ★まわり隊!", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"スタートデッキ アソビ★まわり隊！推し 熱千めら", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに6枚以下でなければ使えない。<br><br>自分のデッキの上から4枚を見る。その中から、#アソビ★まわり隊!を持つホロメンを好きな枚数公開し、公開したホロメンを手札に加える。そして残ったカードを好きな順でデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD20-013", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD20-013_U.png", //SRC
		"ぐるぐるTIME!", //NAME
		"サポート", //TYPE
		"イベント", //TYPE2
		"", //TAG
		"U", //RARE
		"スタートデッキ アソビ★まわり隊！推し 熱千めら", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分のステージのホロメン全員が#アソビ★まわり隊!を持つホロメンでなければ使えない。<br><br>相手のバックホロメン1人を選ぶ。選んだホロメンと相手のセンターホロメンを交代させる。その後、相手と勝敗が決まるまでじゃんけんする。自分が勝ったなら、自分のデッキを3枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hSD14-010", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD20/hSD14-010_C_03.png", //SRC
		"holoAN", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ アソビ★まわり隊！推し 熱千めら", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキを3枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hBP01-104", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP01/hBP01-104_C.png", //SRC
		"ふつうのパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ アソビ★まわり隊！推し 熱千めら", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキから、Debutホロメン1枚を公開し、ステージに出す。そしてデッキをシャッフルする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hBP05-074", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hBP05/hBP05-074_C.png", //SRC
		"フレンドリーパソコン", //NAME
		"サポート", //TYPE
		"アイテム", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ アソビ★まわり隊！推し 熱千めら", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"自分のデッキから、エクストラ「このホロメンはデッキに何枚でも入れられる」を持つDebutホロメン1~2枚を公開し、ステージに出す。そしてデッキをシャッフルする。Debutホロメンを2枚出したなら、さらに、自分の手札1枚をデッキの下に戻す。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hSD01-017", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/hSD01/hSD01-017_C.png", //SRC
		"マネちゃん", //NAME
		"サポート", //TYPE
		"スタッフ", //TYPE2
		"", //TAG
		"C", //RARE
		"スタートデッキ アソビ★まわり隊！推し 熱千めら", //PRODUCT
		"", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"このカードは、自分の手札がこのカードを含まずに1枚以上なければ使えない。<br><br>自分の手札すべてをデッキに戻してシャッフルする。そして自分のデッキを5枚引く。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"ターンに1枚しか使えない。", //EXTRA
		"" //BAN
		],
	[
		"hY04-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY04-001_C.png", //SRC
		"青エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"", //RARE
		"スタートデッキ アソビ★まわり隊！推し 熱千めら", //PRODUCT
		"青", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		],
	[
		"hY05-001", //ID
		"https://hololive-official-cardgame.com/wp-content/images/cardlist/COMMON/hY05-001_C.png", //SRC
		"紫エール", //NAME
		"エール", //TYPE
		"", //TYPE2
		"", //TAG
		"", //RARE
		"スタートデッキ アソビ★まわり隊！推し 熱千めら", //PRODUCT
		"紫", //COLOR
		"", //HP
		"", //LEVEL
		"", //BATON
		"", //STAGESKILL
		"", //SKILL
		"", //SPSKILL
		"", //KEYWORD
		"■ホロメンがステージから離れる時、そのホロメンのエールすべてをアーカイブする。<br>■ホロメンがバトンタッチする時、そのホロメンのエールを指定された枚数アーカイブする。", //ART1
		"", //ART2
		"", //ART3
		"", //ART4
		"", //ART5
		"", //EXTRA
		"" //BAN
		]
	]