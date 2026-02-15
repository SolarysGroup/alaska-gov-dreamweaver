var screenWidth = (screen.width < 481) ? true : false;

if(!screenWidth){
$(document).ready(function(){
$("ul.tabnav").tabs("div.tabpanel > div");
$("ul.tabnav2").tabs("div.tabpanel2 > div");
});
$(function(){
	$(".topRow").hover(function(){
		$(this).children("span").fadeOut();
	}, function(){
		$(this).children("span").fadeIn();
	})		
});
}
<!--//--><![CDATA[//><!--
sfHover = function() {
	var sfEls = document.getElementById("menu_list").getElementsByTagName("LI");
	for (var i=0; i<sfEls.length; i++) {
		sfEls[i].onmouseover=function() {
			this.className+=" sfhover";
		}
		sfEls[i].onmouseout=function() {
			this.className=this.className.replace(new RegExp(" sfhover\\b"), "");
		}
	}
}
if (window.attachEvent) window.attachEvent("onload", sfHover);

//--><!]]>
