(function(){
"use strict";
var _init=false,_done=false;
function _api(){
  var w=window,t=0;
  while(!w.API&&w.parent&&w.parent!==w){if(++t>7)break;w=w.parent;}
  if(!w.API&&window.opener){
    var o=window.opener,t2=0;
    while(!o.API&&o.parent&&o.parent!==o){if(++t2>7)break;o=o.parent;}
    return o.API||null;
  }
  return w.API||null;
}
window.SCORM={
  init:function(){
    var a=_api();
    if(a){
      var r=a.LMSInitialize("");
      _init=(r==="true"||r===true);
      if(_init){a.LMSSetValue("cmi.core.lesson_status","incomplete");a.LMSCommit("");}
    }
  },
  complete:function(){
    if(_done)return;var a=_api();
    if(a&&_init){
      a.LMSSetValue("cmi.core.lesson_status","passed");
      a.LMSSetValue("cmi.core.score.raw","100");
      a.LMSSetValue("cmi.core.score.min","0");
      a.LMSSetValue("cmi.core.score.max","100");
      a.LMSCommit("");a.LMSFinish("");_done=true;
    }
  },
  finish:function(){
    var a=_api();
    if(a&&_init){a.LMSCommit("");a.LMSFinish("");_done=true;}
  }
};
window.scormComplete=function(){window.SCORM.complete();};
window.addEventListener("load",function(){window.SCORM.init();});
window.addEventListener("beforeunload",function(){window.SCORM.finish();});
})();
