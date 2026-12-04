const jerseyAssetsBase = new URL('kits/', document.currentScript.src).href;
const teams=[
['Algeria','#f5f5ed','#168353','#168353','#f5f5ed'],['Argentina','#f9f9f5','#78b8df','#152d63','#f8f8f5','stripes'],['Australia','#f3c921','#176740','#117c79','#e4e69d'],['Austria','#d62932','#f5f5f1','#f5f5f1','#cf282f'],['Belgium','#b21e2c','#e8bb48','#e8dfc7','#a51f2b'],['Bosnia and Herzegovina','#1859a7','#f8f8f5','#f8f8f5','#1456a0'],['Brazil','#f8d829','#1a824b','#1645a3','#f6f6f3'],['Cabo Verde','#1954a2','#f7f7f5','#f6f7f4','#1755a2'],['Canada','#d92832','#f8f8f4','#f8f8f4','#cf2731'],['Colombia','#f2d138','#a72d35','#ac2634','#f2cf38'],['Croatia','#f6f7f3','#d52d36','#153c75','#eeece7','checks'],['Curaçao','#1268b1','#f3d13f','#f3e9bd','#106ab2'],['Czech Republic','#c42d35','#f4f4f0','#f5f5f1','#c82c35'],['DR Congo','#278fd0','#efce3e','#f2f3ef','#1886c5'],['Ecuador','#f3d12c','#21447c','#244071','#f2d333'],['Egypt','#d4212c','#f7f6ef','#f4f2e9','#d5272e'],['England','#f7f6ee','#233d73','#be2735','#f1f0e9'],['France','#183c78','#f4f2eb','#f3f4ef','#21457e'],['Germany','#f7f7f1','#252d2c','#b92332','#f2f0e9'],['Ghana','#f7f7f0','#cd3034','#c92b33','#f3f3ed'],['Haiti','#214baa','#d73738','#eeefea','#2054a8'],['Iran','#f7f7f2','#238153','#bf2936','#f1f1eb'],['Iraq','#f4f6ef','#168151','#168151','#f4f5ef'],['Ivory Coast','#ed791f','#278048','#f5f5ec','#ed781f'],['Japan','#18447c','#d54243','#f3f4f0','#1b477c'],['Jordan','#d62e34','#f5f5ee','#f3f4ef','#ce2d32'],['Mexico','#207548','#d8d8cb','#eeeadd','#aa323b'],['Morocco','#bd2d35','#26824e','#f0f1ea','#328253'],['Netherlands','#f1872c','#273d7b','#f5f5ed','#ed8328'],['New Zealand','#f1f1ed','#26372f','#222e2d','#f3f3ee'],['Norway','#c8303a','#f5f4ec','#f4f4ed','#d02d39'],['Panama','#ce3035','#f4f4f0','#f5f5ef','#c62e37'],['Paraguay','#f4f4ed','#ca3039','#1d4381','#f3f4ef','stripes'],['Portugal','#bc2934','#1c7852','#efece3','#25805d'],['Qatar','#772e40','#f5f2eb','#f3f1e9','#782e42'],['Saudi Arabia','#f4f4ee','#168458','#168458','#f5f5ee'],['Scotland','#1b3366','#f3f4ef','#f2e5b4','#1b3366'],['Senegal','#f8faf1','#16804b','#16804b','#f8faf1'],['South Africa','#edcf2d','#268351','#25834e','#edcf2d'],['South Korea','#d93038','#172e48','#172f42','#f3f1e9'],['Spain','#b72530','#edbd3c','#eee5d6','#bd2a35'],['Sweden','#f2d32b','#2456a1','#1e4d91','#efcf2c'],['Switzerland','#d52b35','#f6f6ef','#f4f4ef','#d42b34'],['Tunisia','#f7f6ee','#ce3036','#ca3036','#f6f6ef'],['Turkey','#f4f3ee','#d32b36','#d32b36','#f4f3ee'],['United States','#f2f1e9','#a0a6a8','#101c35','#b3bdd0'],['Uruguay','#7fc8e4','#263e55','#f2f1e9','#79bcd8'],['Uzbekistan','#f5f5ef','#3989bd','#3087c4','#f4f4ed']];
const kits=teams.flatMap(t=>[{id:t[0]+'|Home',country:t[0],type:'Home',base:t[1],accent:t[2],pattern:t[5]||'trim'},{id:t[0]+'|Away',country:t[0],type:'Away',base:t[3],accent:t[4],pattern:'trim'}]);
const kitArt={"Mexico":[[["Kit_left_arm_mex26h.png","#3a7257"],["Kit_body_mex26h.png","#3a7257"],["Kit_right_arm_mex26h.png","#3a7257"]],[["Kit_left_arm_mex26a.png",null],["Kit_body_mex26a.png",null],["Kit_right_arm_mex26a.png",null]]],"South Africa":[[["Kit_left_arm_rsa26h.png",null],["Kit_body_rsa26hA.png",null],["Kit_right_arm_rsa26h.png",null]],[["Kit_left_arm_rsa26a.png",null],["Kit_body_rsa26aA.png",null],["Kit_right_arm_rsa26a.png",null]]],"South Korea":[[["Kit_left_arm_kor26h.png","#D20010"],["Kit_body_kor26h.png","#D20010"],["Kit_right_arm_kor26h.png","#D20010"]],[["Kit_left_arm_kor26a.png","#9685bc"],["Kit_body_kor26a.png","#9685bc"],["Kit_right_arm_kor26a.png","#9685bc"]]],"Czech Republic":[[["Kit_left_arm_cze26h.png",null],["Kit_body_cze26h.png",null],["Kit_right_arm_cze26h.png",null]],[["Kit_left_arm_cze26a.png",null],["Kit_body_cze26a.png",null],["Kit_right_arm_cze26a.png",null]]],"Canada":[[["Kit_left_arm_can26h.png",null],["Kit_body_can26h.png",null],["Kit_right_arm_can26h.png",null]],[["Kit_left_arm_can26t.png",null],["Kit_body_can26t.png",null],["Kit_right_arm_can26t.png",null]]],"Bosnia and Herzegovina":[[["Kit_left_arm_bih26h.png",null],["Kit_body_bih26h.png",null],["Kit_right_arm_bih26h.png",null]],[["Kit_left_arm_bih26h.png","#001b76"],["Kit_body_bih26a.png","#ffffff"],["Kit_right_arm_bih26h.png","#001b76"]]],"Qatar":[[["Kit_left_arm_qat26h.png",null],["Kit_body_qat26hA.png",null],["Kit_right_arm_qat26h.png",null]],[["Kit_left_arm_qat26a.png",null],["Kit_body_qat26aA.png",null],["Kit_right_arm_qat26a.png",null]]],"Switzerland":[[["Kit_left_arm_sui26h.png",null],["Kit_body_sui26h.png",null],["Kit_right_arm_sui26h.png",null]],[["Kit_left_arm_sui26a.png",null],["Kit_body_sui26a.png",null],["Kit_right_arm_sui26a.png",null]]],"Brazil":[[["Kit_left_arm_bra26h.png","#FFE540"],["Kit_body_bra26h.png","#FFE540"],["Kit_right_arm_bra26h.png","#FFE540"]],[["Kit_left_arm_bra26a.png","#2A4A9F"],["Kit_body_bra26a.png","#2A4A9F"],["Kit_right_arm_bra26a.png","#2A4A9F"]]],"Morocco":[[["Kit_left_arm_mrc26h.png",null],["Kit_body_mrc26h.png",null],["Kit_right_arm_mrc26h.png",null]],[["Kit_left_arm_mrc26a.png",null],["Kit_body_mrc26a.png",null],["Kit_right_arm_mrc26a.png",null]]],"Haiti":[[["Kit_left_arm_hai26H.png","#0000ff"],["Kit_body_hai26H1.png","#0000ff"],["Kit_right_arm_hai26H.png","#0000ff"]],[["Kit_left_arm_hai26A.png","#ffffff"],["Kit_body_hai26A1.png","#ffffff"],["Kit_right_arm_hai26A.png","#ffffff"]]],"Scotland":[[["Kit_left_arm_sco26h.png",null],["Kit_body_sco26hA.png",null],["Kit_right_arm_sco26h.png",null]],[["Kit_left_arm_sco26a.png",null],["Kit_body_sco26aA.png",null],["Kit_right_arm_sco26a.png",null]]],"United States":[[["Kit_left_arm_usa26h.png",null],["Kit_body_usa26h.png",null],["Kit_right_arm_usa26h.png",null]],[["Kit_left_arm_usa26a.png",null],["Kit_body_usa26a.png",null],["Kit_right_arm_usa26a.png",null]]],"Paraguay":[[["Kit_left_arm_par26h.png",null],["Kit_body_par26h.png",null],["Kit_right_arm_par26h.png",null]],[["Kit_left_arm_par26A.png",null],["Kit_body_par26A.png",null],["Kit_right_arm_par26A.png",null]]],"Australia":[[["Kit_left_arm_aus26h.png",null],["Kit_body_aus26h.png",null],["Kit_right_arm_aus26h.png",null]],[["Kit_left_arm_aus26a.png",null],["Kit_body_aus26a.png",null],["Kit_right_arm_aus26a.png",null]]],"Turkey":[[["Kit_left_arm_tur26h.png",null],["Kit_body_tur26h.png",null],["Kit_right_arm_tur26h.png",null]],[["Kit_left_arm_tur26a.png",null],["Kit_body_tur26a.png",null],["Kit_right_arm_tur26a.png",null]]],"Germany":[[["Kit_left_arm_ger26h.png",null],["Kit_body_ger26hA.png",null],["Kit_right_arm_ger26h.png",null]],[["Kit_left_arm_ger26a.png",null],["Kit_body_ger26a.png",null],["Kit_right_arm_ger26a.png",null]]],"Curaçao":[[["Kit_left_arm_cur26h.png",null],["Kit_body_cur26hA.png",null],["Kit_right_arm_cur26h.png",null]],[["Kit_left_arm_cur26a.png",null],["Kit_body_cur26aA.png",null],["Kit_right_arm_cur26a.png",null]]],"Ivory Coast":[[["Kit_left_arm_civ26h.png","#ff7d1d"],["Kit_body_civ26h.png","#ff7d1d"],["Kit_right_arm_civ26h.png","#ff7d1d"]],[["Kit_left_arm_mrc26a.png",null],["Kit_body_civ26a.png",null],["Kit_right_arm_mrc26a.png",null]]],"Ecuador":[[["Kit_left_arm_ecu26h.png",null],["Kit_body_ecu26h.png",null],["Kit_right_arm_ecu26h.png",null]],[["Kit_left_arm_ecu26a.png",null],["Kit_body_ecu26a.png",null],["Kit_right_arm_ecu26a.png",null]]],"Netherlands":[[["Kit_left_arm_ned26h.png",null],["Kit_body_ned26h.png",null],["Kit_right_arm_ned26h.png",null]],[["Kit_left_arm_ned26a.png",null],["Kit_body_ned26a.png",null],["Kit_right_arm_ned26a.png",null]]],"Japan":[[["Kit_left_arm_jpn26h.png",null],["Kit_body_jpn26h.png",null],["Kit_right_arm_jpn26h.png",null]],[["Kit_left_arm_jpn26a.png",null],["Kit_body_jpn26a.png",null],["Kit_right_arm_jpn26a.png",null]]],"Sweden":[[["Kit_left_arm_swe26h.png","#f5e85c"],["Kit_body_swe26hA.png","#f5e85c"],["Kit_right_arm_swe26h.png","#f5e85c"]],[["Kit_left_arm_swe26a.png","#f5e85c"],["Kit_body_swe26aA.png","#f5e85c"],["Kit_right_arm_swe26a.png","#f5e85c"]]],"Tunisia":[[["Kit_left_arm_tun26h.png","#ffffff"],["Kit_body_tun26h.png","#ffffff"],["Kit_right_arm_tun26h.png","#ffffff"]],[["Kit_left_arm_tun26a.png","#ff0000"],["Kit_body_tun26a.png","#ff0000"],["Kit_right_arm_tun26a.png","#ff0000"]]],"Belgium":[[["Kit_left_arm_bel26h.png",null],["Kit_body_bel26hA.png",null],["Kit_right_arm_bel26h.png",null]],[["Kit_left_arm_bel26a.png",null],["Kit_body_bel26aA.png",null],["Kit_right_arm_bel26a.png",null]]],"Egypt":[[["Kit_left_arm_egy26h.png","#ff0000"],["Kit_body_egy26h.png","#ff0000"],["Kit_right_arm_egy26h.png","#ff0000"]],[["Kit_left_arm_mrc26a.png",null],["Kit_body_egy26a.png",null],["Kit_right_arm_mrc26a.png",null]]],"Iran":[[["Kit_left_arm_irn26h.png",null],["Kit_body_irn26h.png",null],["Kit_right_arm_irn26h.png",null]],[["Kit_left_arm_irn26a.png",null],["Kit_body_irn26a.png",null],["Kit_right_arm_irn26a.png",null]]],"New Zealand":[[["Kit_left_arm_nzl26h.png",null],["Kit_body_nzl26h.png",null],["Kit_right_arm_nzl26h.png",null]],[["Kit_left_arm_nze26a.png",null],["Kit_body_nze26a.png",null],["Kit_right_arm_nze26a.png",null]]],"Spain":[[["Kit_left_arm_esp26h.png",null],["Kit_body_esp26hA.png",null],["Kit_right_arm_esp26h.png",null]],[["Kit_left_arm_esp26a.png",null],["Kit_body_esp26a.png",null],["Kit_right_arm_esp26a.png",null]]],"Cabo Verde":[[["Kit_left_arm_cpv26h.png",null],["Kit_body_cpv26h.png",null],["Kit_right_arm_cpv26h.png",null]],[["Kit_left_arm_cpv26a.png",null],["Kit_body_cpv26a.png",null],["Kit_right_arm_cpv26a.png",null]]],"Saudi Arabia":[[["Kit_left_arm_ksa26h.png",null],["Kit_body_ksa26h.png",null],["Kit_right_arm_ksa26h.png",null]],[["Kit_left_arm_ksa26a.png",null],["Kit_body_ksa26a.png",null],["Kit_right_arm_ksa26a.png",null]]],"Uruguay":[[["Kit_left_arm_uru26h.png",null],["Kit_body_uru26h.png",null],["Kit_right_arm_uru26h.png",null]],[["Kit_left_arm_uru26a.png",null],["Kit_body_uru26a.png",null],["Kit_right_arm_uru26a.png",null]]],"France":[[["Kit_left_arm_fra26H.png",null],["Kit_body_fra26H.png",null],["Kit_right_arm_fra26H.png",null]],[["Kit_left_arm_fra26a.png",null],["Kit_body_fra26a.png",null],["Kit_right_arm_fra26a.png",null]]],"Senegal":[[["Kit_left_arm_sen26h.png",null],["Kit_body_sen26h.png",null],["Kit_right_arm_sen26h.png",null]],[["Kit_left_arm_sen26a.png",null],["Kit_body_sen26a.png",null],["Kit_right_arm_sen26a.png",null]]],"Iraq":[[["Kit_left_arm_iraq26h.png","#FFFFFF"],["Kit_body_iraq26h.png","#FFFFFF"],["Kit_right_arm_iraq26h.png","#FFFFFF"]],[["Kit_left_arm_iraq26a.png","#228a59"],["Kit_body_iraq26a.png","#228a59"],["Kit_right_arm_iraq26a.png","#228a59"]]],"Norway":[[["Kit_left_arm_nor26h.png","#BA0C2F"],["Kit_body_nor26h.png","#BA0C2F"],["Kit_right_arm_nor26h.png","#BA0C2F"]],[["Kit_left_arm_nor26a.png","#000000"],["Kit_body_nor26a.png","#000000"],["Kit_right_arm_nor26a.png","#000000"]]],"Argentina":[[["Kit_left_arm_arg26h.png",null],["Kit_body_arg26hA_wc.png",null],["Kit_right_arm_arg26h.png",null]],[["Kit_left_arm_arg26A.png",null],["Kit_body_arg26aA_wc.png",null],["Kit_right_arm_arg26A.png",null]]],"Algeria":[[["Kit_left_arm_alg26h.png",null],["Kit_body_alg26hA.png",null],["Kit_right_arm_alg26h.png",null]],[["Kit_left_arm_alg26a.png",null],["Kit_body_alg26aA.png",null],["Kit_right_arm_alg26a.png",null]]],"Austria":[[["Kit_left_arm_aut26h.png",null],["Kit_body_aut26h.png",null],["Kit_right_arm_aut26h.png",null]],[["Kit_left_arm_aut26a.png",null],["Kit_body_aut26a.png",null],["Kit_right_arm_aut26a.png",null]]],"Jordan":[[["Kit_left_arm_jor26h.png","#ffffff"],["Kit_body_jor26h.png","#ffffff"],["Kit_right_arm_jor26h.png","#ffffff"]],[["Kit_left_arm_jor26a.png",null],["Kit_body_jor26a.png",null],["Kit_right_arm_jor26a.png",null]]],"Portugal":[[["Kit_left_arm_por26h.png",null],["Kit_body_por26h.png",null],["Kit_right_arm_por26h.png",null]],[["Kit_left_arm_por26a.png",null],["Kit_body_por26a.png",null],["Kit_right_arm_por26a.png",null]]],"DR Congo":[[["Kit_left_arm_cod2526h.png",null],["Kit_body_cod2526h.png",null],["Kit_right_arm_cod2526h.png",null]],[["Kit_left_arm_cod2526a.png",null],["Kit_body_cod2526a.png",null],["Kit_right_arm_cod2526a.png",null]]],"Uzbekistan":[[["Kit_left_arm.png","#ffffff"],["Kit_body_uzb26a.png","#ffffff"],["Kit_right_arm.png","#ffffff"]],[["Kit_left_arm.png","#0000ff"],["Kit_body_uzb26h.png","#0000ff"],["Kit_right_arm.png","#0000ff"]]],"Colombia":[[["Kit_left_arm_col26h.png",null],["Kit_body_col26hA.png",null],["Kit_right_arm_col26h.png",null]],[["Kit_left_arm_col26a.png",null],["Kit_body_col26aA.png",null],["Kit_right_arm_col26a.png",null]]],"England":[[["Kit_left_arm_eng26H.png",null],["Kit_body_eng26H.png",null],["Kit_right_arm_eng26H.png",null]],[["Kit_left_arm_eng26A.png",null],["Kit_body_eng26A.png",null],["Kit_right_arm_eng26A.png",null]]],"Croatia":[[["Kit_left_arm_cro26h.png",null],["Kit_body_cro26h.png",null],["Kit_right_arm_cro26h.png",null]],[["Kit_left_arm_cro26a.png",null],["Kit_body_cro26a.png",null],["Kit_right_arm_cro26a.png",null]]],"Ghana":[[["Kit_left_arm_gha26a.png",null],["Kit_body_gha26a.png",null],["Kit_right_arm_gha26a.png",null]],[["Kit_left_arm_gha26h.png",null],["Kit_body_gha26h.png",null],["Kit_right_arm_gha26h.png",null]]],"Panama":[[["Kit_left_arm_pan26h.png",null],["Kit_body_pan26h.png",null],["Kit_right_arm_pan26h.png",null]],[["Kit_left_arm_pan26a.png","#ffffff"],["Kit_body_pan26a.png","#ffffff"],["Kit_right_arm_pan26a.png","#ffffff"]]]};

const simpleKits={};
simpleKits["Algeria|Home"]=["#f8f8f3","#17814c","fine"];
simpleKits["Algeria|Away"]=["#087951","#eee9dc","pin"];
simpleKits["Argentina|Away"]=["#101427","#3862d0","waves"];
simpleKits["Australia|Home"]=["#f5ba12","#176348","plain"];
simpleKits["Australia|Away"]=["#126851","#ef997f","shoulders"];
simpleKits["Austria|Home"]=["#d6242e","#202026","sleeves"];
simpleKits["Austria|Away"]=["#f6f8f4","#cbb979","geometry"];
simpleKits["Belgium|Home"]=["#d52232","#e4bc33","shoulderlines"];
simpleKits["Belgium|Away"]=["#a8dfeb","#e8a5c1","diamonds"];
simpleKits["Bosnia and Herzegovina|Home"]=["#173e94","#d9bb42","pin"];
simpleKits["Bosnia and Herzegovina|Away"]=["#f6f6f1","#244a91","sleeves"];
simpleKits["Brazil|Home"]=["#f7d726","#167f4d","dots"];
simpleKits["Brazil|Away"]=["#101b43","#3870af","waves"];
simpleKits["Cabo Verde|Home"]=["#1748b0","#db373b","geometry"];
simpleKits["Cabo Verde|Away"]=["#f5f6f3","#2858a1","geometry"];
simpleKits["Canada|Home"]=["#d52232","#a51728","geometry"];
simpleKits["Canada|Away"]=["#202127","#a6adb1","splashes"];
simpleKits["Colombia|Home"]=["#f4d01f","#d73839","shoulderlines"];
simpleKits["Colombia|Away"]=["#263d65","#d4d42c","pin"];
simpleKits["Croatia|Away"]=["#1b4db1","#182d67","checks"];
simpleKits["Curaçao|Home"]=["#1754be","#f0d840","shoulderlines"];
simpleKits["Curaçao|Away"]=["#f5edc9","#1977c6","shoulderlines"];
simpleKits["Czech Republic|Home"]=["#c92834","#202e4c","plain"];
simpleKits["Czech Republic|Away"]=["#f7f7f2","#caad65","diamonds"];
simpleKits["DR Congo|Home"]=["#42aeda","#e93c3b","waves"];
simpleKits["DR Congo|Away"]=["#f8f8f3","#51b4dd","diamonds"];
simpleKits["Ecuador|Home"]=["#f5ce2f","#1f396c","horizontal"];
simpleKits["Ecuador|Away"]=["#172c55","#d4ad50","plain"];
simpleKits["Egypt|Home"]=["#d92631","#ae2530","geometry"];
simpleKits["Egypt|Away"]=["#f6f6f2","#d8d8cf","geometry"];
simpleKits["England|Home"]=["#f7f7f2","#27365e","plain"];
simpleKits["England|Away"]=["#cf2736","#26365f","plain"];
simpleKits["France|Away"]=["#d1ebe1","#c6aa76","plain"];
simpleKits["Germany|Home"]=["#f7f7f1","#272d32","germany"];
simpleKits["Germany|Away"]=["#1a344e","#76bcb8","dots"];
simpleKits["Ghana|Home"]=["#dfbb62","#1d7652","geometry"];
simpleKits["Ghana|Away"]=["#f7f7f1","#df9d76","diamonds"];
simpleKits["Haiti|Home"]=["#174ab2","#d72d37","plain"];
simpleKits["Haiti|Away"]=["#f5f5f0","#d42c34","plain"];
simpleKits["Iran|Home"]=["#f8f7f1","#c6c9c2","dots"];
simpleKits["Iran|Away"]=["#d72c35","#ad2731","dots"];
simpleKits["Iraq|Home"]=["#f7f7f1","#cfd7ca","geometry"];
simpleKits["Iraq|Away"]=["#219969","#b7d8b6","geometry"];
simpleKits["Ivory Coast|Home"]=["#ef791a","#b45f1f","dots"];
simpleKits["Ivory Coast|Away"]=["#f9f9f1","#eabf8b","diamonds"];
simpleKits["Japan|Home"]=["#16366f","#6689be","waves"];
simpleKits["Japan|Away"]=["#f7f5e9","#b8a47d","rainbow"];
simpleKits["Jordan|Home"]=["#f8f7f0","#d63139","shoulderdots"];
simpleKits["Jordan|Away"]=["#d92934","#faf9f2","shoulderdots"];
simpleKits["Mexico|Home"]=["#167a55","#106448","geometry"];
simpleKits["Mexico|Away"]=["#f7f6ee","#1c6b4b","plain"];
simpleKits["Morocco|Home"]=["#bf2634","#22834f","geometry"];
simpleKits["Morocco|Away"]=["#f6f6ef","#d8bf89","geometry"];
simpleKits["Netherlands|Home"]=["#ef7832","#1b2e49","plain"];
simpleKits["Netherlands|Away"]=["#f8f7f0","#e36c31","band"];
simpleKits["New Zealand|Home"]=["#f7f7f1","#d6dcd5","waves"];
simpleKits["New Zealand|Away"]=["#202528","#5b6460","waves"];
simpleKits["Norway|Away"]=["#171b24","#555b67","cross"];
simpleKits["Panama|Home"]=["#d92d38","#193f78","plain"];
simpleKits["Panama|Away"]=["#f7f7f2","#d2b56c","plain"];
simpleKits["Paraguay|Home"]=["#fafaf3","#db343d","stripes"];
simpleKits["Paraguay|Away"]=["#17274f","#478cbb","waves"];
simpleKits["Portugal|Home"]=["#b92332","#145c50","waves"];
simpleKits["Portugal|Away"]=["#d9f1e8","#75c7b8","chevron"];
simpleKits["Qatar|Home"]=["#78243e","#582036","chevron"];
simpleKits["Qatar|Away"]=["#f7f6ee","#792a43","shoulderlines"];
simpleKits["Saudi Arabia|Home"]=["#145e4a","#9777b0","diamonds"];
simpleKits["Saudi Arabia|Away"]=["#f5f4ed","#bbd2bf","diamonds"];
simpleKits["Scotland|Home"]=["#192f5c","#465d81","diamonds"];
simpleKits["Scotland|Away"]=["#dc6661","#1b315e","pin"];
simpleKits["Senegal|Away"]=["#16804b","#e5bd4a","diamonds"];
simpleKits["South Africa|Home"]=["#f3d52d","#19804e","geometry"];
simpleKits["South Africa|Away"]=["#176f50","#d8c449","pin"];
simpleKits["South Korea|Home"]=["#dd2b3a","#aa2632","waves"];
simpleKits["South Korea|Away"]=["#aaa0c8","#d4cce0","splashes"];
simpleKits["Spain|Home"]=["#b92332","#d5a43e","pin"];
simpleKits["Spain|Away"]=["#f2eee0","#a72b36","plain"];
simpleKits["Sweden|Home"]=["#f4d729","#1952a1","shoulderlines"];
simpleKits["Sweden|Away"]=["#245a9f","#d8c63c","pin"];
simpleKits["Switzerland|Home"]=["#d62534","#f1f1ed","plain"];
simpleKits["Switzerland|Away"]=["#c9e9bb","#91ce82","splashes"];
simpleKits["Tunisia|Home"]=["#f7f7f2","#d43038","plain"];
simpleKits["Tunisia|Away"]=["#d82c38","#f2f2eb","shoulders"];
simpleKits["Turkey|Home"]=["#f8f8f2","#d62a36","band"];
simpleKits["Turkey|Away"]=["#d62a36","#ab2630","waves"];
simpleKits["United States|Home"]=["#f8f8f3","#d63942","waves"];
simpleKits["Uruguay|Home"]=["#92c6e2","#f5f5f0","fine"];
simpleKits["Uruguay|Away"]=["#192744","#4e72bb","chevron"];
simpleKits["Uzbekistan|Home"]=["#f8f8f2","#174eb2","geometry"];
simpleKits["Uzbekistan|Away"]=["#164ab0","#94b8d5","geometry"];
function simpleShirt(i,kit,profile,number){
 const [base,accent,kind]=profile,id='shirt-'+(number?'p'+i:'k'+i);
 const star=`<path d="m0-3 .8 2.1 2.3.1-1.8 1.4.6 2.2L0 1.5-1.9 2.8l.6-2.2-1.8-1.4 2.3-.1z"/>`;
 const motifs={
 plain:'',fine:`<path d="M36 12v47M42 12v47M48 12v47M54 12v47M60 12v47M66 12v47" stroke="${accent}" stroke-width=".6" opacity=".18"/>`,
 pin:`<path d="M32 4v55M38 4v55M44 4v55M50 4v55M56 4v55M62 4v55M68 4v55" stroke="${accent}" stroke-width="1" opacity=".65"/>`,
 stripes:`<path d="M32 0h7v59h-7zM46 0h7v59h-7zM60 0h7v59h-7z" fill="${accent}"/>`,
 horizontal:`<path d="M28 20h44M28 28h44M28 36h44M28 44h44M28 52h44" stroke="${accent}" stroke-width="1" opacity=".5"/>`,
 band:`<path d="M24 22h52v10H24z" fill="${accent}"/>`,
 cross:`<path d="M0 22h100v11H0zM36 0h11v59H36z" fill="#f7f7ef"/><path d="M0 25h100v5H0zM39 0h5v59h-5z" fill="${accent}"/>`,
 sleeves:`<path d="M0 0h31v42H0zM69 0h31v42H69z" fill="${accent}"/>`,
 shoulders:`<path d="M12 0h76v18H12z" fill="${accent}" opacity=".75"/>`,
 shoulderlines:`<path d="M27 4 14 17M30 5 17 18M33 6 20 19M73 4l13 13M70 5l13 13M67 6l13 13" stroke="${accent}" stroke-width="2"/>`,
 shoulderdots:`<g fill="${accent}" opacity=".8">${[[20,18],[24,15],[28,12],[22,23],[26,20],[30,17],[25,27],[29,24],[33,21],[80,18],[76,15],[72,12],[78,23],[74,20],[70,17],[75,27],[71,24],[67,21]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.2"/>`).join('')}</g>`,
 diamonds:`<g fill="none" stroke="${accent}" opacity=".42" stroke-width="1.2">${[18,31,44].map(y=>[34,46,58,70].map(x=>`<path d="m${x} ${y-4} 4 4-4 4-4-4z"/>`).join('')).join('')}</g>`,
 geometry:`<path d="m30 20 10-8 10 8 10-8 10 8-10 8 10 8-10 8-10-8-10 8-10-8 10-8z M40 12v16l10 8 10-8V12M40 44V28h20v16" fill="none" stroke="${accent}" stroke-width="1" opacity=".4"/>`,
 checks:`<path d="M30 9h8v8h-8zm16 0h8v8h-8zm16 0h8v8h-8zM38 17h8v8h-8zm16 0h8v8h-8zM30 25h8v8h-8zm16 0h8v8h-8zm16 0h8v8h-8zM38 33h8v8h-8zm16 0h8v8h-8zM30 41h8v8h-8zm16 0h8v8h-8zm16 0h8v8h-8zM38 49h8v10h-8zm16 0h8v10h-8z" fill="${accent}"/>`,
 chevron:`<path d="M23 11 50 30 77 11M23 17 50 36 77 17M23 23 50 42 77 23" fill="none" stroke="${accent}" stroke-width="3" opacity=".48"/>`,
 germany:`<path d="m20 9 30 20L80 9" fill="none" stroke="#242a29" stroke-width="5"/><path d="m22 14 28 19 28-19" fill="none" stroke="#ce2930" stroke-width="4"/><path d="m24 19 26 18 26-18" fill="none" stroke="#e9c63f" stroke-width="4"/>`,
 diagonal:`<path d="M20 31 52 2M20 39 60 2M23 47 68 4M29 53 74 11M38 57 80 18" fill="none" stroke="${accent}" stroke-width="2" opacity=".45"/>`,
 waves:`<path d="M23 18q7-5 14 0t14 0 14 0 14 0M23 27q7-5 14 0t14 0 14 0 14 0M23 36q7-5 14 0t14 0 14 0 14 0M23 45q7-5 14 0t14 0 14 0 14 0M23 54q7-5 14 0t14 0 14 0 14 0" fill="none" stroke="${accent}" stroke-width="2" opacity=".5"/>`,
 splashes:`<path d="m30 14 7 3-5 3 8 2-5 4 8 3-7 3 6 4-8 2 6 4-9 2M65 12l-7 5 8 2-6 4 7 2-7 4 8 4-6 3 7 4-7 3 5 4" fill="none" stroke="${accent}" stroke-width="2" opacity=".55"/>`,
 dots:`<g fill="${accent}" opacity=".45">${[17,25,33,41,49,57].map((y,r)=>[34,42,50,58,66].map(x=>`<circle cx="${x+(r%2)*3}" cy="${y}" r="1.3"/>`).join('')).join('')}</g>`,
 stars:`<g fill="${accent}" opacity=".8">${[[33,18],[48,15],[63,18],[40,28],[57,29],[33,39],[49,40],[65,39],[40,51],[58,51]].map(([x,y])=>`<g transform="translate(${x} ${y})">${star}</g>`).join('')}</g>`,
 rainbow:`<path d="M34 8v51" stroke="#d9847f"/><path d="M40 8v51" stroke="#e3b860"/><path d="M46 8v51" stroke="#90b68e"/><path d="M52 8v51" stroke="#7eacd0"/><path d="M58 8v51" stroke="#b5a1cc"/><path d="M64 8v51" stroke="#d8a399"/>`
 };
 return `<svg class="shirt" viewBox="0 0 100 59" aria-hidden="true"><defs><clipPath id="${id}"><path d="M31 5 12 25 28 39 31 36 31 59 69 59 69 36 72 39 88 25 69 5 61 5Q50 10 39 5Z"/></clipPath></defs><g clip-path="url(#${id})"><rect width="100" height="59" fill="${base}"/>${motifs[kind]||''}<path d="M38 5Q50 13 62 5" fill="none" stroke="${accent}" stroke-width="2.5"/><path d="M21 32l7 5M79 32l-7 5" stroke="${accent}" stroke-width="1.6"/><circle cx="61" cy="16" r="2.3" fill="${accent}" opacity=".9"/></g></svg>`;
}
function shirt(i,kit=kits[0],number=true){
 const simple=simpleKits[kit.id];if(simple)return simpleShirt(i,kit,simple,number);
 const vectors={
  'United States|Away':{base:'#162138',trim:'#bd3642',design:`<g fill="#26334c" opacity=".9">${[[19,15],[33,13],[47,15],[61,13],[76,15],[25,25],[42,24],[59,25],[76,24],[17,35],[34,35],[51,35],[68,35],[83,35],[25,46],[42,46],[59,46],[76,46],[17,55],[34,55],[51,55],[68,55],[83,55]].map(([x,y])=>`<path transform="translate(${x} ${y})" d="m0-3 .8 2.1 2.3.1-1.8 1.4.6 2.2L0 1.5-1.9 2.8l.6-2.2-1.8-1.4 2.3-.1z"/>`).join('')}</g><path d="M31 7 25 3M69 7 75 3M30 39v20M70 39v20" stroke="#b2293a" stroke-width="1.4" fill="none"/>`},
  'Senegal|Home':{base:'#fafbf6',trim:'#16804b',design:`<g opacity=".5"><path d="M25 14l4-3 4 3-4 3zM60 17l4-3 4 3-4 3zM38 27l4-3 4 3-4 3zM65 39l4-3 4 3-4 3zM27 48l4-3 4 3-4 3z" fill="#eab96b"/><path d="M35 17l4-3 4 3-4 3zM53 28l4-3 4 3-4 3zM22 37l4-3 4 3-4 3zM48 47l4-3 4 3-4 3z" fill="#d9948d"/><path d="M48 14l4-3 4 3-4 3zM26 26l4-3 4 3-4 3zM57 38l4-3 4 3-4 3zM36 43l4-3 4 3-4 3z" fill="#8cbea1"/></g><g fill="none" opacity=".24" stroke-width="1"><path stroke="#d98e94" d="M34 7v52M66 7v52M37 12v47M63 12v47"/><path stroke="#9bbba6" d="m21 18 4-4 4 4-4 4zm50 0 4-4 4 4-4 4zM23 28l4-4 4 4-4 4zm46 0 4-4 4 4-4 4zM24 41l4-4 4 4-4 4zm44 0 4-4 4 4-4 4zM46 21q4-3 8 0M44 32q6-3 12 0M45 44q5-3 10 0"/><path stroke="#dfba76" d="m41 15 3 2-3 2-3-2zm18 0 3 2-3 2-3-2zM42 37q8 3 16 0M42 50q8 3 16 0"/></g><path d="M30 20v39M70 20v39" stroke="#16804b" stroke-width="4"/><circle cx="60" cy="18" r="4" fill="#f7faf4" stroke="#147f4c" stroke-width="1.2"/><circle cx="60" cy="18" r="2.5" fill="#e8c458" opacity=".8"/>`},
  'Argentina|Home':{base:'#f8f8f2',trim:'#202b36',design:`<path d="M26 0h12v59H26zM45 0h12v59H45zM64 0h12v59H64z" fill="#78bce2"/><path d="M30 1 20 8M32 3 22 10M34 5 24 12M70 1 80 8M68 3 78 10M66 5 76 12" stroke="#252d35" stroke-width="1.4"/>`},
  'Croatia|Home':{base:'#f9faf6',trim:'#173c76',design:`<path d="M25 8h10v10H25zm20 0h10v10H45zm20 0h10v10H65zM15 18h10v10H15zm20 0h10v10H35zm20 0h10v10H55zm20 0h10v10H75zM25 28h10v10H25zm20 0h10v10H45zm20 0h10v10H65zM15 38h10v10H15zm20 0h10v10H35zm20 0h10v10H55zm20 0h10v10H75zM25 48h10v11H25zm20 0h10v11H45zm20 0h10v11H65z" fill="#d52632"/>`},
  'Norway|Home':{base:'#c52937',trim:'#172b58',design:`<path d="M0 22h100v11H0zM36 0h11v59H36z" fill="#fafaf3"/><path d="M0 25h100v5H0zM39 0h5v59h-5z" fill="#1f315f"/>`},
  'France|Home':{base:'#183a72',trim:'#f4f3e9',design:`<path d="M10 30 48-2M9 40 58-2M14 48 69 1M20 55 76 8M30 59 83 15M42 59 89 23" fill="none" stroke="#3a5890" stroke-width="3" opacity=".65"/>`}
 };
 const vector=vectors[kit.id];
 if(vector){const id='shirt-'+(number?'p'+i:'k'+i);return `<svg class="shirt" viewBox="0 0 100 59" aria-hidden="true"><defs><clipPath id="${id}"><path d="M31 5 12 25 28 39 31 36 31 59 69 59 69 36 72 39 88 25 69 5 61 5Q50 10 39 5Z"/></clipPath></defs><g clip-path="url(#${id})"><rect width="100" height="59" fill="${vector.base}"/>${vector.design}<path d="M38 5Q50 13 62 5" fill="none" stroke="${vector.trim}" stroke-width="3"/><path d="M20 17l8-8M80 17l-8-8" stroke="${vector.trim}" stroke-width="1.3" opacity=".65"/></g></svg>`}
 const parts=kitArt[kit.country][kit.type==='Home'?0:1];
 const id='shirt-'+(number?'p'+i:'k'+i);
 const image=(part,x,width)=>`<image href="${jerseyAssetsBase}${part[0]}" x="${x}" y="0" width="${width}" height="59"/>`;
 return `<svg class="shirt" viewBox="0 0 100 59" aria-hidden="true"><defs><clipPath id="${id}"><path d="M31 5 12 25 28 39 31 36 31 59 69 59 69 36 72 39 88 25 69 5 61 5Q50 10 39 5Z"/></clipPath></defs><g clip-path="url(#${id})"><rect width="100" height="59" fill="${kit.base}"/>${image(parts[0],0,31)}${image(parts[1],31,38)}${image(parts[2],69,31)}</g></svg>`;
}
