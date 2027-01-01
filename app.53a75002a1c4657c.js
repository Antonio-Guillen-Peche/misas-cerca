!function(t,e){"object"==typeof exports&&"object"==typeof module?module.exports=e():"function"==typeof define&&define.amd?define([],e):"object"==typeof exports?exports.rrule=e():t.rrule=e()}("undefined"!=typeof self?self:this,(()=>(()=>{"use strict";var t={d:(e,n)=>{for(var r in n)t.o(n,r)&&!t.o(e,r)&&Object.defineProperty(e,r,{enumerable:!0,get:n[r]})},o:(t,e)=>Object.prototype.hasOwnProperty.call(t,e),r:t=>{"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(t,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(t,"__esModule",{value:!0})}},e={};t.r(e),t.d(e,{ALL_WEEKDAYS:()=>n,Frequency:()=>Z,RRule:()=>Pt,RRuleSet:()=>Gt,Weekday:()=>r,datetime:()=>b,rrulestr:()=>Kt});var n=["MO","TU","WE","TH","FR","SA","SU"],r=function(){function t(t,e){if(0===e)throw new Error("Can't create weekday with n == 0");this.weekday=t,this.n=e}return t.fromStr=function(e){return new t(n.indexOf(e))},t.prototype.nth=function(e){return this.n===e?this:new t(this.weekday,e)},t.prototype.equals=function(t){return this.weekday===t.weekday&&this.n===t.n},t.prototype.toString=function(){var t=n[this.weekday];return this.n&&(t=(this.n>0?"+":"")+String(this.n)+t),t},t.prototype.getJsWeekday=function(){return 6===this.weekday?0:this.weekday+1},t}(),i=function(t){return null!=t},o=function(t){return"number"==typeof t},a=function(t){return"string"==typeof t&&n.includes(t)},s=Array.isArray,u=function(t,e){void 0===e&&(e=t),1===arguments.length&&(e=t,t=0);for(var n=[],r=t;r<e;r++)n.push(r);return n},h=function(t,e){var n=0,r=[];if(s(t))for(;n<e;n++)r[n]=[].concat(t);else for(;n<e;n++)r[n]=t;return r};function y(t,e,n){void 0===n&&(n=" ");var r=String(t);return e>>=0,r.length>e?String(r):((e-=r.length)>n.length&&(n+=h(n,e/n.length)),n.slice(0,e)+String(r))}var c=function(t,e){var n=t%e;return n*e<0?n+e:n},d=function(t,e){return{div:Math.floor(t/e),mod:c(t,e)}},l=function(t){return!i(t)||0===t.length},f=function(t){return!l(t)},p=function(t,e){return f(t)&&-1!==t.indexOf(e)},b=function(t,e,n,r,i,o){return void 0===r&&(r=0),void 0===i&&(i=0),void 0===o&&(o=0),new Date(Date.UTC(t,e-1,n,r,i,o))},m=[31,28,31,30,31,30,31,31,30,31,30,31],w=864e5,v=b(1970,1,1),g=[6,0,1,2,3,4,5],k=function(t){return t%4==0&&t%100!=0||t%400==0},E=function(t){return t instanceof Date},T=function(t){return E(t)&&!isNaN(t.getTime())},x=function(t){return e=v,n=t.getTime()-e.getTime(),Math.round(n/w);var e,n},D=function(t){return new Date(v.getTime()+t*w)},O=function(t){var e=t.getUTCMonth();return 1===e&&k(t.getUTCFullYear())?29:m[e]},S=function(t){return g[t.getUTCDay()]},U=function(t,e){var n=b(t,e+1,1);return[S(n),O(n)]},Y=function(t,e){return e=e||t,new Date(Date.UTC(t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate(),e.getHours(),e.getMinutes(),e.getSeconds(),e.getMilliseconds()))},L=function(t){return new Date(t.getTime())},M=function(t){for(var e=[],n=0;n<t.length;n++)e.push(L(t[n]));return e},_=function(t){t.sort((function(t,e){return t.getTime()-e.getTime()}))},R=function(t,e){void 0===e&&(e=!0);var n=new Date(t);return[y(n.getUTCFullYear().toString(),4,"0"),y(n.getUTCMonth()+1,2,"0"),y(n.getUTCDate(),2,"0"),"T",y(n.getUTCHours(),2,"0"),y(n.getUTCMinutes(),2,"0"),y(n.getUTCSeconds(),2,"0"),e?"Z":""].join("")},N=function(t){var e=/^(\d{4})(\d{2})(\d{2})(T(\d{2})(\d{2})(\d{2})Z?)?$/.exec(t);if(!e)throw new Error("Invalid UNTIL value: ".concat(t));return new Date(Date.UTC(parseInt(e[1],10),parseInt(e[2],10)-1,parseInt(e[3],10),parseInt(e[5],10)||0,parseInt(e[6],10)||0,parseInt(e[7],10)||0))},A=function(t,e){return t.toLocaleString("sv-SE",{timeZone:e}).replace(" ","T")+"Z"};const C=function(){function t(t,e){this.minDate=null,this.maxDate=null,this._result=[],this.total=0,this.method=t,this.args=e,"between"===t?(this.maxDate=e.inc?e.before:new Date(e.before.getTime()-1),this.minDate=e.inc?e.after:new Date(e.after.getTime()+1)):"before"===t?this.maxDate=e.inc?e.dt:new Date(e.dt.getTime()-1):"after"===t&&(this.minDate=e.inc?e.dt:new Date(e.dt.getTime()+1))}return t.prototype.accept=function(t){++this.total;var e=this.minDate&&t<this.minDate,n=this.maxDate&&t>this.maxDate;if("between"===this.method){if(e)return!0;if(n)return!1}else if("before"===this.method){if(n)return!1}else if("after"===this.method)return!!e||(this.add(t),!1);return this.add(t)},t.prototype.add=function(t){return this._result.push(t),!0},t.prototype.getValue=function(){var t=this._result;switch(this.method){case"all":case"between":return t;default:return t.length?t[t.length-1]:null}},t.prototype.clone=function(){return new t(this.method,this.args)},t}();var I=function(t,e){return I=Object.setPrototypeOf||{__proto__:[]}instanceof Array&&function(t,e){t.__proto__=e}||function(t,e){for(var n in e)Object.prototype.hasOwnProperty.call(e,n)&&(t[n]=e[n])},I(t,e)};function j(t,e){if("function"!=typeof e&&null!==e)throw new TypeError("Class extends value "+String(e)+" is not a constructor or null");function n(){this.constructor=t}I(t,e),t.prototype=null===e?Object.create(e):(n.prototype=e.prototype,new n)}var W=function(){return W=Object.assign||function(t){for(var e,n=1,r=arguments.length;n<r;n++)for(var i in e=arguments[n])Object.prototype.hasOwnProperty.call(e,i)&&(t[i]=e[i]);return t},W.apply(this,arguments)};Object.create;function H(t,e,n){if(n||2===arguments.length)for(var r,i=0,o=e.length;i<o;i++)!r&&i in e||(r||(r=Array.prototype.slice.call(e,0,i)),r[i]=e[i]);return t.concat(r||Array.prototype.slice.call(e))}Object.create;const q=function(t){function e(e,n,r){var i=t.call(this,e,n)||this;return i.iterator=r,i}return j(e,t),e.prototype.add=function(t){return!!this.iterator(t,this._result.length)&&(this._result.push(t),!0)},e}(C);const P={dayNames:["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],monthNames:["January","February","March","April","May","June","July","August","September","October","November","December"],tokens:{SKIP:/^[ \r\n\t]+|^\.$/,number:/^[1-9][0-9]*/,numberAsText:/^(one|two|three)/i,every:/^every/i,"day(s)":/^days?/i,"weekday(s)":/^weekdays?/i,"week(s)":/^weeks?/i,"hour(s)":/^hours?/i,"minute(s)":/^minutes?/i,"month(s)":/^months?/i,"year(s)":/^years?/i,on:/^(on|in)/i,at:/^(at)/i,the:/^the/i,first:/^first/i,second:/^second/i,third:/^third/i,nth:/^([1-9][0-9]*)(\.|th|nd|rd|st)/i,last:/^last/i,for:/^for/i,"time(s)":/^times?/i,until:/^(un)?til/i,monday:/^mo(n(day)?)?/i,tuesday:/^tu(e(s(day)?)?)?/i,wednesday:/^we(d(n(esday)?)?)?/i,thursday:/^th(u(r(sday)?)?)?/i,friday:/^fr(i(day)?)?/i,saturday:/^sa(t(urday)?)?/i,sunday:/^su(n(day)?)?/i,january:/^jan(uary)?/i,february:/^feb(ruary)?/i,march:/^mar(ch)?/i,april:/^apr(il)?/i,may:/^may/i,june:/^june?/i,july:/^july?/i,august:/^aug(ust)?/i,september:/^sep(t(ember)?)?/i,october:/^oct(ober)?/i,november:/^nov(ember)?/i,december:/^dec(ember)?/i,comma:/^(,\s*|(and|or)\s*)+/i}};var F=function(t,e){return-1!==t.indexOf(e)},z=function(t){return t.toString()},K=function(t,e,n){return"".concat(e," ").concat(n,", ").concat(t)};const B=function(){function t(t,e,n,r){if(void 0===e&&(e=z),void 0===n&&(n=P),void 0===r&&(r=K),this.text=[],this.language=n||P,this.gettext=e,this.dateFormatter=r,this.rrule=t,this.options=t.options,this.origOptions=t.origOptions,this.origOptions.bymonthday){var o=[].concat(this.options.bymonthday),a=[].concat(this.options.bynmonthday);o.sort((function(t,e){return t-e})),a.sort((function(t,e){return e-t})),this.bymonthday=o.concat(a),this.bymonthday.length||(this.bymonthday=null)}if(i(this.origOptions.byweekday)){var u=s(this.origOptions.byweekday)?this.origOptions.byweekday:[this.origOptions.byweekday],h=String(u);this.byweekday={allWeeks:u.filter((function(t){return!t.n})),someWeeks:u.filter((function(t){return Boolean(t.n)})),isWeekdays:-1!==h.indexOf("MO")&&-1!==h.indexOf("TU")&&-1!==h.indexOf("WE")&&-1!==h.indexOf("TH")&&-1!==h.indexOf("FR")&&-1===h.indexOf("SA")&&-1===h.indexOf("SU"),isEveryDay:-1!==h.indexOf("MO")&&-1!==h.indexOf("TU")&&-1!==h.indexOf("WE")&&-1!==h.indexOf("TH")&&-1!==h.indexOf("FR")&&-1!==h.indexOf("SA")&&-1!==h.indexOf("SU")};var y=function(t,e){return t.weekday-e.weekday};this.byweekday.allWeeks.sort(y),this.byweekday.someWeeks.sort(y),this.byweekday.allWeeks.length||(this.byweekday.allWeeks=null),this.byweekday.someWeeks.length||(this.byweekday.someWeeks=null)}else this.byweekday=null}return t.isFullyConvertible=function(e){if(!(e.options.freq in t.IMPLEMENTED))return!1;if(e.origOptions.until&&e.origOptions.count)return!1;for(var n in e.origOptions){if(F(["dtstart","tzid","wkst","freq"],n))return!0;if(!F(t.IMPLEMENTED[e.options.freq],n))return!1}return!0},t.prototype.isFullyConvertible=function(){return t.isFullyConvertible(this.rrule)},t.prototype.toString=function(){var e=this.gettext;if(!(this.options.freq in t.IMPLEMENTED))return e("RRule error: Unable to fully convert this rrule to text");if(this.text=[e("every")],this[Pt.FREQUENCIES[this.options.freq]](),this.options.until){this.add(e("until"));var n=this.options.until;this.add(this.dateFormatter(n.getUTCFullYear(),this.language.monthNames[n.getUTCMonth()],n.getUTCDate()))}else this.options.count&&this.add(e("for")).add(this.options.count.toString()).add(this.plural(this.options.count)?e("times"):e("time"));return this.isFullyConvertible()||this.add(e("(~ approximate)")),this.text.join("")},t.prototype.HOURLY=function(){var t=this.gettext;1!==this.options.interval&&this.add(this.options.interval.toString()),this.add(this.plural(this.options.interval)?t("hours"):t("hour"))},t.prototype.MINUTELY=function(){var t=this.gettext;1!==this.options.interval&&this.add(this.options.interval.toString()),this.add(this.plural(this.options.interval)?t("minutes"):t("minute"))},t.prototype.DAILY=function(){var t=this.gettext;1!==this.options.interval&&this.add(this.options.interval.toString()),this.byweekday&&this.byweekday.isWeekdays?this.add(this.plural(this.options.interval)?t("weekdays"):t("weekday")):this.add(this.plural(this.options.interval)?t("days"):t("day")),this.origOptions.bymonth&&(this.add(t("in")),this._bymonth()),this.bymonthday?this._bymonthday():this.byweekday?this._byweekday():this.origOptions.byhour&&this._byhour()},t.prototype.WEEKLY=function(){var t=this.gettext;1!==this.options.interval&&this.add(this.options.interval.toString()).add(this.plural(this.options.interval)?t("weeks"):t("week")),this.byweekday&&this.byweekday.isWeekdays?1===this.options.interval?this.add(this.plural(this.options.interval)?t("weekdays"):t("weekday")):this.add(t("on")).add(t("weekdays")):this.byweekday&&this.byweekday.isEveryDay?this.add(this.plural(this.options.interval)?t("days"):t("day")):(1===this.options.interval&&this.add(t("week")),this.origOptions.bymonth&&(this.add(t("in")),this._bymonth()),this.bymonthday?this._bymonthday():this.byweekday&&this._byweekday(),this.origOptions.byhour&&this._byhour())},t.prototype.MONTHLY=function(){var t=this.gettext;this.origOptions.bymonth?(1!==this.options.interval&&(this.add(this.options.interval.toString()).add(t("months")),this.plural(this.options.interval)&&this.add(t("in"))),this._bymonth()):(1!==this.options.interval&&this.add(this.options.interval.toString()),this.add(this.plural(this.options.interval)?t("months"):t("month"))),this.bymonthday?this._bymonthday():this.byweekday&&this.byweekday.isWeekdays?this.add(t("on")).add(t("weekdays")):this.byweekday&&this._byweekday()},t.prototype.YEARLY=function(){var t=this.gettext;this.origOptions.bymonth?(1!==this.options.interval&&(this.add(this.options.interval.toString()),this.add(t("years"))),this._bymonth()):(1!==this.options.interval&&this.add(this.options.interval.toString()),this.add(this.plural(this.options.interval)?t("years"):t("year"))),this.bymonthday?this._bymonthday():this.byweekday&&this._byweekday(),this.options.byyearday&&this.add(t("on the")).add(this.list(this.options.byyearday,this.nth,t("and"))).add(t("day")),this.options.byweekno&&this.add(t("in")).add(this.plural(this.options.byweekno.length)?t("weeks"):t("week")).add(this.list(this.options.byweekno,void 0,t("and")))},t.prototype._bymonthday=function(){var t=this.gettext;this.byweekday&&this.byweekday.allWeeks?this.add(t("on")).add(this.list(this.byweekday.allWeeks,this.weekdaytext,t("or"))).add(t("the")).add(this.list(this.bymonthday,this.nth,t("or"))):this.add(t("on the")).add(this.list(this.bymonthday,this.nth,t("and")))},t.prototype._byweekday=function(){var t=this.gettext;this.byweekday.allWeeks&&!this.byweekday.isWeekdays&&this.add(t("on")).add(this.list(this.byweekday.allWeeks,this.weekdaytext)),this.byweekday.someWeeks&&(this.byweekday.allWeeks&&this.add(t("and")),this.add(t("on the")).add(this.list(this.byweekday.someWeeks,this.weekdaytext,t("and"))))},t.prototype._byhour=function(){var t=this.gettext;this.add(t("at")).add(this.list(this.origOptions.byhour,void 0,t("and")))},t.prototype._bymonth=function(){this.add(this.list(this.options.bymonth,this.monthtext,this.gettext("and")))},t.prototype.nth=function(t){var e;t=parseInt(t.toString(),10);var n=this.gettext;if(-1===t)return n("last");var r=Math.abs(t);switch(r){case 1:case 21:case 31:e=r+n("st");break;case 2:case 22:e=r+n("nd");break;case 3:case 23:e=r+n("rd");break;default:e=r+n("th")}return t<0?e+" "+n("last"):e},t.prototype.monthtext=function(t){return this.language.monthNames[t-1]},t.prototype.weekdaytext=function(t){var e=o(t)?(t+1)%7:t.getJsWeekday();return(t.n?this.nth(t.n)+" ":"")+this.language.dayNames[e]},t.prototype.plural=function(t){return t%100!=1},t.prototype.add=function(t){return this.text.push(" "),this.text.push(t),this},t.prototype.list=function(t,e,n,r){var i=this;void 0===r&&(r=","),s(t)||(t=[t]);e=e||function(t){return t.toString()};var o=function(t){return e&&e.call(i,t)};return n?function(t,e,n){for(var r="",i=0;i<t.length;i++)0!==i&&(i===t.length-1?r+=" "+n+" ":r+=e+" "),r+=t[i];return r}(t.map(o),r,n):t.map(o).join(r+" ")},t}();var Z,X=function(){function t(t){this.done=!0,this.rules=t}return t.prototype.start=function(t){return this.text=t,this.done=!1,this.nextSymbol()},t.prototype.isDone=function(){return this.done&&null===this.symbol},t.prototype.nextSymbol=function(){var t,e;this.symbol=null,this.value=null;do{if(this.done)return!1;for(var n in t=null,this.rules){var r=this.rules[n].exec(this.text);r&&(null===t||r[0].length>t[0].length)&&(t=r,e=n)}if(null!=t&&(this.text=this.text.substr(t[0].length),""===this.text&&(this.done=!0)),null==t)return this.done=!0,this.symbol=null,void(this.value=null)}while("SKIP"===e);return this.symbol=e,this.value=t,!0},t.prototype.accept=function(t){if(this.symbol===t){if(this.value){var e=this.value;return this.nextSymbol(),e}return this.nextSymbol(),!0}return!1},t.prototype.acceptNumber=function(){return this.accept("number")},t.prototype.expect=function(t){if(this.accept(t))return!0;throw new Error("expected "+t+" but found "+this.symbol)},t}();function G(t,e){void 0===e&&(e=P);var n={},r=new X(e.tokens);return r.start(t)?(function(){r.expect("every");var t=r.acceptNumber();t&&(n.interval=parseInt(t[0],10));if(r.isDone())throw new Error("Unexpected end");switch(r.symbol){case"day(s)":n.freq=Pt.DAILY,r.nextSymbol()&&(o(),h());break;case"weekday(s)":n.freq=Pt.WEEKLY,n.byweekday=[Pt.MO,Pt.TU,Pt.WE,Pt.TH,Pt.FR],r.nextSymbol(),o(),h();break;case"week(s)":n.freq=Pt.WEEKLY,r.nextSymbol()&&(i(),o(),h());break;case"hour(s)":n.freq=Pt.HOURLY,r.nextSymbol()&&(i(),h());break;case"minute(s)":n.freq=Pt.MINUTELY,r.nextSymbol()&&(i(),h());break;case"month(s)":n.freq=Pt.MONTHLY,r.nextSymbol()&&(i(),h());break;case"year(s)":n.freq=Pt.YEARLY,r.nextSymbol()&&(i(),h());break;case"monday":case"tuesday":case"wednesday":case"thursday":case"friday":case"saturday":case"sunday":n.freq=Pt.WEEKLY;var e=r.symbol.substr(0,2).toUpperCase();if(n.byweekday=[Pt[e]],!r.nextSymbol())return;for(;r.accept("comma");){if(r.isDone())throw new Error("Unexpected end");var y=s();if(!y)throw new Error("Unexpected symbol "+r.symbol+", expected weekday");n.byweekday.push(Pt[y]),r.nextSymbol()}o(),function(){r.accept("on"),r.accept("the");var t=u();if(!t)return;n.bymonthday=[t],r.nextSymbol();for(;r.accept("comma");){if(!(t=u()))throw new Error("Unexpected symbol "+r.symbol+"; expected monthday");n.bymonthday.push(t),r.nextSymbol()}}(),h();break;case"january":case"february":case"march":case"april":case"may":case"june":case"july":case"august":case"september":case"october":case"november":case"december":if(n.freq=Pt.YEARLY,n.bymonth=[a()],!r.nextSymbol())return;for(;r.accept("comma");){if(r.isDone())throw new Error("Unexpected end");var c=a();if(!c)throw new Error("Unexpected symbol "+r.symbol+", expected month");n.bymonth.push(c),r.nextSymbol()}i(),h();break;default:throw new Error("Unknown symbol")}}(),n):null;function i(){var t=r.accept("on"),e=r.accept("the");if(t||e)do{var i=u(),o=s(),h=a();if(i)o?(r.nextSymbol(),n.byweekday||(n.byweekday=[]),n.byweekday.push(Pt[o].nth(i))):(n.bymonthday||(n.bymonthday=[]),n.bymonthday.push(i),r.accept("day(s)"));else if(o)r.nextSymbol(),n.byweekday||(n.byweekday=[]),n.byweekday.push(Pt[o]);else if("weekday(s)"===r.symbol)r.nextSymbol(),n.byweekday||(n.byweekday=[Pt.MO,Pt.TU,Pt.WE,Pt.TH,Pt.FR]);else if("week(s)"===r.symbol){r.nextSymbol();var y=r.acceptNumber();if(!y)throw new Error("Unexpected symbol "+r.symbol+", expected week number");for(n.byweekno=[parseInt(y[0],10)];r.accept("comma");){if(!(y=r.acceptNumber()))throw new Error("Unexpected symbol "+r.symbol+"; expected monthday");n.byweekno.push(parseInt(y[0],10))}}else{if(!h)return;r.nextSymbol(),n.bymonth||(n.bymonth=[]),n.bymonth.push(h)}}while(r.accept("comma")||r.accept("the")||r.accept("on"))}function o(){if(r.accept("at"))do{var t=r.acceptNumber();if(!t)throw new Error("Unexpected symbol "+r.symbol+", expected hour");for(n.byhour=[parseInt(t[0],10)];r.accept("comma");){if(!(t=r.acceptNumber()))throw new Error("Unexpected symbol "+r.symbol+"; expected hour");n.byhour.push(parseInt(t[0],10))}}while(r.accept("comma")||r.accept("at"))}function a(){switch(r.symbol){case"january":return 1;case"february":return 2;case"march":return 3;case"april":return 4;case"may":return 5;case"june":return 6;case"july":return 7;case"august":return 8;case"september":return 9;case"october":return 10;case"november":return 11;case"december":return 12;default:return!1}}function s(){switch(r.symbol){case"monday":case"tuesday":case"wednesday":case"thursday":case"friday":case"saturday":case"sunday":return r.symbol.substr(0,2).toUpperCase();default:return!1}}function u(){switch(r.symbol){case"last":return r.nextSymbol(),-1;case"first":return r.nextSymbol(),1;case"second":return r.nextSymbol(),r.accept("last")?-2:2;case"third":return r.nextSymbol(),r.accept("last")?-3:3;case"nth":var t=parseInt(r.value[1],10);if(t<-366||t>366)throw new Error("Nth out of range: "+t);return r.nextSymbol(),r.accept("last")?-t:t;default:return!1}}function h(){if("until"===r.symbol){var t=Date.parse(r.text);if(!t)throw new Error("Cannot parse until date:"+r.text);n.until=new Date(t)}else r.accept("for")&&(n.count=parseInt(r.value[0],10),r.expect("number"))}}function Q(t){return t<Z.HOURLY}!function(t){t[t.YEARLY=0]="YEARLY",t[t.MONTHLY=1]="MONTHLY",t[t.WEEKLY=2]="WEEKLY",t[t.DAILY=3]="DAILY",t[t.HOURLY=4]="HOURLY",t[t.MINUTELY=5]="MINUTELY",t[t.SECONDLY=6]="SECONDLY"}(Z||(Z={}));var $=function(t,e){return void 0===e&&(e=P),new Pt(G(t,e)||void 0)},J=["count","until","interval","byweekday","bymonthday","bymonth"];B.IMPLEMENTED=[],B.IMPLEMENTED[Z.HOURLY]=J,B.IMPLEMENTED[Z.MINUTELY]=J,B.IMPLEMENTED[Z.DAILY]=["byhour"].concat(J),B.IMPLEMENTED[Z.WEEKLY]=J,B.IMPLEMENTED[Z.MONTHLY]=J,B.IMPLEMENTED[Z.YEARLY]=["byweekno","byyearday"].concat(J);var V=B.isFullyConvertible,tt=function(){function t(t,e,n,r){this.hour=t,this.minute=e,this.second=n,this.millisecond=r||0}return t.prototype.getHours=function(){return this.hour},t.prototype.getMinutes=function(){return this.minute},t.prototype.getSeconds=function(){return this.second},t.prototype.getMilliseconds=function(){return this.millisecond},t.prototype.getTime=function(){return 1e3*(60*this.hour*60+60*this.minute+this.second)+this.millisecond},t}(),et=function(t){function e(e,n,r,i,o,a,s){var u=t.call(this,i,o,a,s)||this;return u.year=e,u.month=n,u.day=r,u}return j(e,t),e.fromDate=function(t){return new this(t.getUTCFullYear(),t.getUTCMonth()+1,t.getUTCDate(),t.getUTCHours(),t.getUTCMinutes(),t.getUTCSeconds(),t.valueOf()%1e3)},e.prototype.getWeekday=function(){return S(new Date(this.getTime()))},e.prototype.getTime=function(){return new Date(Date.UTC(this.year,this.month-1,this.day,this.hour,this.minute,this.second,this.millisecond)).getTime()},e.prototype.getDay=function(){return this.day},e.prototype.getMonth=function(){return this.month},e.prototype.getYear=function(){return this.year},e.prototype.addYears=function(t){this.year+=t},e.prototype.addMonths=function(t){if(this.month+=t,this.month>12){var e=Math.floor(this.month/12),n=c(this.month,12);this.month=n,this.year+=e,0===this.month&&(this.month=12,--this.year)}},e.prototype.addWeekly=function(t,e){e>this.getWeekday()?this.day+=-(this.getWeekday()+1+(6-e))+7*t:this.day+=-(this.getWeekday()-e)+7*t,this.fixDay()},e.prototype.addDaily=function(t){this.day+=t,this.fixDay()},e.prototype.addHours=function(t,e,n){for(e&&(this.hour+=Math.floor((23-this.hour)/t)*t);;){this.hour+=t;var r=d(this.hour,24),i=r.div,o=r.mod;if(i&&(this.hour=o,this.addDaily(i)),l(n)||p(n,this.hour))break}},e.prototype.addMinutes=function(t,e,n,r){for(e&&(this.minute+=Math.floor((1439-(60*this.hour+this.minute))/t)*t);;){this.minute+=t;var i=d(this.minute,60),o=i.div,a=i.mod;if(o&&(this.minute=a,this.addHours(o,!1,n)),(l(n)||p(n,this.hour))&&(l(r)||p(r,this.minute)))break}},e.prototype.addSeconds=function(t,e,n,r,i){for(e&&(this.second+=Math.floor((86399-(3600*this.hour+60*this.minute+this.second))/t)*t);;){this.second+=t;var o=d(this.second,60),a=o.div,s=o.mod;if(a&&(this.second=s,this.addMinutes(a,!1,n,r)),(l(n)||p(n,this.hour))&&(l(r)||p(r,this.minute))&&(l(i)||p(i,this.second)))break}},e.prototype.fixDay=function(){if(!(this.day<=28)){var t=U(this.year,this.month-1)[1];if(!(this.day<=t))for(;this.day>t;){if(this.day-=t,++this.month,13===this.month&&(this.month=1,++this.year,this.year>9999))return;t=U(this.year,this.month-1)[1]}}},e.prototype.add=function(t,e){var n=t.freq,r=t.interval,i=t.wkst,o=t.byhour,a=t.byminute,s=t.bysecond;switch(n){case Z.YEARLY:return this.addYears(r);case Z.MONTHLY:return this.addMonths(r);case Z.WEEKLY:return this.addWeekly(r,i);case Z.DAILY:return this.addDaily(r);case Z.HOURLY:return this.addHours(r,e,o);case Z.MINUTELY:return this.addMinutes(r,e,o,a);case Z.SECONDLY:return this.addSeconds(r,e,o,a,s)}},e}(tt);function nt(t){for(var e=[],n=0,r=Object.keys(t);n<r.length;n++){var i=r[n];p(qt,i)||e.push(i),E(t[i])&&!T(t[i])&&e.push(i)}if(e.length)throw new Error("Invalid options: "+e.join(", "));return W({},t)}function rt(t){var e=W(W({},Ht),nt(t));if(i(e.byeaster)&&(e.freq=Pt.YEARLY),!i(e.freq)||!Pt.FREQUENCIES[e.freq])throw new Error("Invalid frequency: ".concat(e.freq," ").concat(t.freq));if(e.dtstart||(e.dtstart=new Date((new Date).setMilliseconds(0))),i(e.wkst)?o(e.wkst)||(e.wkst=e.wkst.weekday):e.wkst=Pt.MO.weekday,i(e.bysetpos)){o(e.bysetpos)&&(e.bysetpos=[e.bysetpos]);for(var n=0;n<e.bysetpos.length;n++){if(0===(y=e.bysetpos[n])||!(y>=-366&&y<=366))throw new Error("bysetpos must be between 1 and 366, or between -366 and -1")}}if(!(Boolean(e.byweekno)||f(e.byweekno)||f(e.byyearday)||Boolean(e.bymonthday)||f(e.bymonthday)||i(e.byweekday)||i(e.byeaster)))switch(e.freq){case Pt.YEARLY:e.bymonth||(e.bymonth=e.dtstart.getUTCMonth()+1),e.bymonthday=e.dtstart.getUTCDate();break;case Pt.MONTHLY:e.bymonthday=e.dtstart.getUTCDate();break;case Pt.WEEKLY:e.byweekday=[S(e.dtstart)]}if(i(e.bymonth)&&!s(e.bymonth)&&(e.bymonth=[e.bymonth]),i(e.byyearday)&&!s(e.byyearday)&&o(e.byyearday)&&(e.byyearday=[e.byyearday]),i(e.bymonthday))if(s(e.bymonthday)){var u=[],h=[];for(n=0;n<e.bymonthday.length;n++){var y;(y=e.bymonthday[n])>0?u.push(y):y<0&&h.push(y)}e.bymonthday=u,e.bynmonthday=h}else e.bymonthday<0?(e.bynmonthday=[e.bymonthday],e.bymonthday=[]):(e.bynmonthday=[],e.bymonthday=[e.bymonthday]);else e.bymonthday=[],e.bynmonthday=[];if(i(e.byweekno)&&!s(e.byweekno)&&(e.byweekno=[e.byweekno]),i(e.byweekday))if(o(e.byweekday))e.byweekday=[e.byweekday],e.bynweekday=null;else if(a(e.byweekday))e.byweekday=[r.fromStr(e.byweekday).weekday],e.bynweekday=null;else if(e.byweekday instanceof r)!e.byweekday.n||e.freq>Pt.MONTHLY?(e.byweekday=[e.byweekday.weekday],e.bynweekday=null):(e.bynweekday=[[e.byweekday.weekday,e.byweekday.n]],e.byweekday=null);else{var c=[],d=[];for(n=0;n<e.byweekday.length;n++){var l=e.byweekday[n];o(l)?c.push(l):a(l)?c.push(r.fromStr(l).weekday):!l.n||e.freq>Pt.MONTHLY?c.push(l.weekday):d.push([l.weekday,l.n])}e.byweekday=f(c)?c:null,e.bynweekday=f(d)?d:null}else e.bynweekday=null;return i(e.byhour)?o(e.byhour)&&(e.byhour=[e.byhour]):e.byhour=e.freq<Pt.HOURLY?[e.dtstart.getUTCHours()]:null,i(e.byminute)?o(e.byminute)&&(e.byminute=[e.byminute]):e.byminute=e.freq<Pt.MINUTELY?[e.dtstart.getUTCMinutes()]:null,i(e.bysecond)?o(e.bysecond)&&(e.bysecond=[e.bysecond]):e.bysecond=e.freq<Pt.SECONDLY?[e.dtstart.getUTCSeconds()]:null,{parsedOptions:e}}function it(t){var e=t.split("\n").map(at).filter((function(t){return null!==t}));return W(W({},e[0]),e[1])}function ot(t){var e={},n=/DTSTART(?:;TZID=([^:=]+?))?(?::|=)([^;\s]+)/i.exec(t);if(!n)return e;var r=n[1],i=n[2];return r&&(e.tzid=r),e.dtstart=N(i),e}function at(t){if(!(t=t.replace(/^\s+|\s+$/,"")).length)return null;var e=/^([A-Z]+?)[:;]/.exec(t.toUpperCase());if(!e)return st(t);var n=e[1];switch(n.toUpperCase()){case"RRULE":case"EXRULE":return st(t);case"DTSTART":return ot(t);default:throw new Error("Unsupported RFC prop ".concat(n," in ").concat(t))}}function st(t){var e=ot(t.replace(/^RRULE:/i,""));return t.replace(/^(?:RRULE|EXRULE):/i,"").split(";").forEach((function(n){var i=n.split("="),o=i[0],a=i[1];switch(o.toUpperCase()){case"FREQ":e.freq=Z[a.toUpperCase()];break;case"WKST":e.wkst=Wt[a.toUpperCase()];break;case"COUNT":case"INTERVAL":case"BYSETPOS":case"BYMONTH":case"BYMONTHDAY":case"BYYEARDAY":case"BYWEEKNO":case"BYHOUR":case"BYMINUTE":case"BYSECOND":var s=function(t){if(-1!==t.indexOf(",")){return t.split(",").map(ut)}return ut(t)}(a),u=o.toLowerCase();e[u]=s;break;case"BYWEEKDAY":case"BYDAY":e.byweekday=function(t){return t.split(",").map((function(t){if(2===t.length)return Wt[t];var e=t.match(/^([+-]?\d{1,2})([A-Z]{2})$/);if(!e||e.length<3)throw new SyntaxError("Invalid weekday string: ".concat(t));var n=Number(e[1]),i=e[2],o=Wt[i].weekday;return new r(o,n)}))}(a);break;case"DTSTART":case"TZID":var h=ot(t);e.tzid=h.tzid,e.dtstart=h.dtstart;break;case"UNTIL":e.until=N(a);break;case"BYEASTER":e.byeaster=Number(a);break;default:throw new Error("Unknown RRULE property '"+o+"'")}})),e}function ut(t){return/^[+-]?\d+$/.test(t)?Number(t):t}var ht=function(){function t(t,e){if(isNaN(t.getTime()))throw new RangeError("Invalid date passed to DateWithZone");this.date=t,this.tzid=e}return Object.defineProperty(t.prototype,"isUTC",{get:function(){return!this.tzid||"UTC"===this.tzid.toUpperCase()},enumerable:!1,configurable:!0}),t.prototype.toString=function(){var t=R(this.date.getTime(),this.isUTC);return this.isUTC?":".concat(t):";TZID=".concat(this.tzid,":").concat(t)},t.prototype.getTime=function(){return this.date.getTime()},t.prototype.rezonedDate=function(){return this.isUTC?this.date:function(t,e){var n=Intl.DateTimeFormat().resolvedOptions().timeZone,r=new Date(A(t,n)),i=new Date(A(t,null!=e?e:"UTC")).getTime()-r.getTime();return new Date(t.getTime()-i)}(this.date,this.tzid)},t}();function yt(t){for(var e,n=[],a="",u=Object.keys(t),h=Object.keys(Ht),y=0;y<u.length;y++)if("tzid"!==u[y]&&p(h,u[y])){var c=u[y].toUpperCase(),d=t[u[y]],l="";if(i(d)&&(!s(d)||d.length)){switch(c){case"FREQ":l=Pt.FREQUENCIES[t.freq];break;case"WKST":l=o(d)?new r(d).toString():d.toString();break;case"BYWEEKDAY":c="BYDAY",l=(e=d,s(e)?e:[e]).map((function(t){return t instanceof r?t:s(t)?new r(t[0],t[1]):new r(t)})).toString();break;case"DTSTART":a=ct(d,t.tzid);break;case"UNTIL":l=R(d,!t.tzid);break;default:if(s(d)){for(var f=[],b=0;b<d.length;b++)f[b]=String(d[b]);l=f.toString()}else l=String(d)}l&&n.push([c,l])}}var m=n.map((function(t){var e=t[0],n=t[1];return"".concat(e,"=").concat(n.toString())})).join(";"),w="";return""!==m&&(w="RRULE:".concat(m)),[a,w].filter((function(t){return!!t})).join("\n")}function ct(t,e){return t?"DTSTART"+new ht(new Date(t),e).toString():""}function dt(t,e){return Array.isArray(t)?!!Array.isArray(e)&&(t.length===e.length&&t.every((function(t,n){return t.getTime()===e[n].getTime()}))):t instanceof Date?e instanceof Date&&t.getTime()===e.getTime():t===e}var lt=function(){function t(){this.all=!1,this.before=[],this.after=[],this.between=[]}return t.prototype._cacheAdd=function(t,e,n){e&&(e=e instanceof Date?L(e):M(e)),"all"===t?this.all=e:(n._value=e,this[t].push(n))},t.prototype._cacheGet=function(t,e){var n=!1,r=e?Object.keys(e):[],i=function(t){for(var n=0;n<r.length;n++){var i=r[n];if(!dt(e[i],t[i]))return!0}return!1},o=this[t];if("all"===t)n=this.all;else if(s(o))for(var a=0;a<o.length;a++){var u=o[a];if(!r.length||!i(u)){n=u._value;break}}if(!n&&this.all){var h=new C(t,e);for(a=0;a<this.all.length&&h.accept(this.all[a]);a++);n=h.getValue(),this._cacheAdd(t,n,e)}return s(n)?M(n):n instanceof Date?L(n):n},t}(),ft=H(H(H(H(H(H(H(H(H(H(H(H(H([],h(1,31),!0),h(2,28),!0),h(3,31),!0),h(4,30),!0),h(5,31),!0),h(6,30),!0),h(7,31),!0),h(8,31),!0),h(9,30),!0),h(10,31),!0),h(11,30),!0),h(12,31),!0),h(1,7),!0),pt=H(H(H(H(H(H(H(H(H(H(H(H(H([],h(1,31),!0),h(2,29),!0),h(3,31),!0),h(4,30),!0),h(5,31),!0),h(6,30),!0),h(7,31),!0),h(8,31),!0),h(9,30),!0),h(10,31),!0),h(11,30),!0),h(12,31),!0),h(1,7),!0),bt=u(1,29),mt=u(1,30),wt=u(1,31),vt=u(1,32),gt=H(H(H(H(H(H(H(H(H(H(H(H(H([],vt,!0),mt,!0),vt,!0),wt,!0),vt,!0),wt,!0),vt,!0),vt,!0),wt,!0),vt,!0),wt,!0),vt,!0),vt.slice(0,7),!0),kt=H(H(H(H(H(H(H(H(H(H(H(H(H([],vt,!0),bt,!0),vt,!0),wt,!0),vt,!0),wt,!0),vt,!0),vt,!0),wt,!0),vt,!0),wt,!0),vt,!0),vt.slice(0,7),!0),Et=u(-28,0),Tt=u(-29,0),xt=u(-30,0),Dt=u(-31,0),Ot=H(H(H(H(H(H(H(H(H(H(H(H(H([],Dt,!0),Tt,!0),Dt,!0),xt,!0),Dt,!0),xt,!0),Dt,!0),Dt,!0),xt,!0),Dt,!0),xt,!0),Dt,!0),Dt.slice(0,7),!0),St=H(H(H(H(H(H(H(H(H(H(H(H(H([],Dt,!0),Et,!0),Dt,!0),xt,!0),Dt,!0),xt,!0),Dt,!0),Dt,!0),xt,!0),Dt,!0),xt,!0),Dt,!0),Dt.slice(0,7),!0),Ut=[0,31,60,91,121,152,182,213,244,274,305,335,366],Yt=[0,31,59,90,120,151,181,212,243,273,304,334,365],Lt=function(){for(var t=[],e=0;e<55;e++)t=t.concat(u(7));return t}();function Mt(t,e){var n,r,i=b(t,1,1),o=k(t)?366:365,a=k(t+1)?366:365,s=x(i),u=S(i),y=W(W({yearlen:o,nextyearlen:a,yearordinal:s,yearweekday:u},function(t){var e=k(t)?366:365,n=b(t,1,1),r=S(n);if(365===e)return{mmask:ft,mdaymask:kt,nmdaymask:St,wdaymask:Lt.slice(r),mrange:Yt};return{mmask:pt,mdaymask:gt,nmdaymask:Ot,wdaymask:Lt.slice(r),mrange:Ut}}(t)),{wnomask:null});if(l(e.byweekno))return y;y.wnomask=h(0,o+7);var d=n=c(7-u+e.wkst,7);d>=4?(d=0,r=y.yearlen+c(u-e.wkst,7)):r=o-d;for(var f=Math.floor(r/7),m=c(r,7),w=Math.floor(f+m/4),v=0;v<e.byweekno.length;v++){var g=e.byweekno[v];if(g<0&&(g+=w+1),g>0&&g<=w){var E=void 0;g>1?(E=d+7*(g-1),d!==n&&(E-=7-n)):E=d;for(var T=0;T<7&&(y.wnomask[E]=1,E++,y.wdaymask[E]!==e.wkst);T++);}}if(p(e.byweekno,1)){E=d+7*w;if(d!==n&&(E-=7-n),E<o)for(v=0;v<7&&(y.wnomask[E]=1,E+=1,y.wdaymask[E]!==e.wkst);v++);}if(d){var D=void 0;if(p(e.byweekno,-1))D=-1;else{var O=S(b(t-1,1,1)),U=c(7-O.valueOf()+e.wkst,7),Y=k(t-1)?366:365,L=void 0;U>=4?(U=0,L=Y+c(O-e.wkst,7)):L=o-d,D=Math.floor(52+c(L,7)/4)}if(p(e.byweekno,D))for(E=0;E<d;E++)y.wnomask[E]=1}return y}const _t=function(){function t(t){this.options=t}return t.prototype.rebuild=function(t,e){var n=this.options;if(t!==this.lastyear&&(this.yearinfo=Mt(t,n)),f(n.bynweekday)&&(e!==this.lastmonth||t!==this.lastyear)){var r=this.yearinfo,o=r.yearlen,a=r.mrange,s=r.wdaymask;this.monthinfo=function(t,e,n,r,i,o){var a={lastyear:t,lastmonth:e,nwdaymask:[]},s=[];if(o.freq===Pt.YEARLY)if(l(o.bymonth))s=[[0,n]];else for(var u=0;u<o.bymonth.length;u++)e=o.bymonth[u],s.push(r.slice(e-1,e+1));else o.freq===Pt.MONTHLY&&(s=[r.slice(e-1,e+1)]);if(l(s))return a;for(a.nwdaymask=h(0,n),u=0;u<s.length;u++)for(var y=s[u],d=y[0],f=y[1]-1,p=0;p<o.bynweekday.length;p++){var b=void 0,m=o.bynweekday[p],w=m[0],v=m[1];v<0?(b=f+7*(v+1),b-=c(i[b]-w,7)):(b=d+7*(v-1),b+=c(7-i[b]+w,7)),d<=b&&b<=f&&(a.nwdaymask[b]=1)}return a}(t,e,o,a,s,n)}i(n.byeaster)&&(this.eastermask=function(t,e){void 0===e&&(e=0);var n=t%19,r=Math.floor(t/100),i=t%100,o=Math.floor(r/4),a=r%4,s=Math.floor((r+8)/25),u=Math.floor((r-s+1)/3),h=Math.floor(19*n+r-o-u+15)%30,y=Math.floor(i/4),c=i%4,d=Math.floor(32+2*a+2*y-h-c)%7,l=Math.floor((n+11*h+22*d)/451),f=Math.floor((h+d-7*l+114)/31),p=(h+d-7*l+114)%31+1,b=Date.UTC(t,f-1,p+e),m=Date.UTC(t,0,1);return[Math.ceil((b-m)/864e5)]}(t,n.byeaster))},Object.defineProperty(t.prototype,"lastyear",{get:function(){return this.monthinfo?this.monthinfo.lastyear:null},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"lastmonth",{get:function(){return this.monthinfo?this.monthinfo.lastmonth:null},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"yearlen",{get:function(){return this.yearinfo.yearlen},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"yearordinal",{get:function(){return this.yearinfo.yearordinal},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"mrange",{get:function(){return this.yearinfo.mrange},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"wdaymask",{get:function(){return this.yearinfo.wdaymask},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"mmask",{get:function(){return this.yearinfo.mmask},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"wnomask",{get:function(){return this.yearinfo.wnomask},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"nwdaymask",{get:function(){return this.monthinfo?this.monthinfo.nwdaymask:[]},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"nextyearlen",{get:function(){return this.yearinfo.nextyearlen},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"mdaymask",{get:function(){return this.yearinfo.mdaymask},enumerable:!1,configurable:!0}),Object.defineProperty(t.prototype,"nmdaymask",{get:function(){return this.yearinfo.nmdaymask},enumerable:!1,configurable:!0}),t.prototype.ydayset=function(){return[u(this.yearlen),0,this.yearlen]},t.prototype.mdayset=function(t,e){for(var n=this.mrange[e-1],r=this.mrange[e],i=h(null,this.yearlen),o=n;o<r;o++)i[o]=o;return[i,n,r]},t.prototype.wdayset=function(t,e,n){for(var r=h(null,this.yearlen+7),i=x(b(t,e,n))-this.yearordinal,o=i,a=0;a<7&&(r[i]=i,++i,this.wdaymask[i]!==this.options.wkst);a++);return[r,o,i]},t.prototype.ddayset=function(t,e,n){var r=h(null,this.yearlen),i=x(b(t,e,n))-this.yearordinal;return r[i]=i,[r,i,i+1]},t.prototype.htimeset=function(t,e,n,r){var i=this,o=[];return this.options.byminute.forEach((function(e){o=o.concat(i.mtimeset(t,e,n,r))})),_(o),o},t.prototype.mtimeset=function(t,e,n,r){var i=this.options.bysecond.map((function(n){return new tt(t,e,n,r)}));return _(i),i},t.prototype.stimeset=function(t,e,n,r){return[new tt(t,e,n,r)]},t.prototype.getdayset=function(t){switch(t){case Z.YEARLY:return this.ydayset.bind(this);case Z.MONTHLY:return this.mdayset.bind(this);case Z.WEEKLY:return this.wdayset.bind(this);case Z.DAILY:default:return this.ddayset.bind(this)}},t.prototype.gettimeset=function(t){switch(t){case Z.HOURLY:return this.htimeset.bind(this);case Z.MINUTELY:return this.mtimeset.bind(this);case Z.SECONDLY:return this.stimeset.bind(this)}},t}();function Rt(t,e,n,r,o,a){for(var s=[],u=0;u<t.length;u++){var h=void 0,y=void 0,d=t[u];d<0?(h=Math.floor(d/e.length),y=c(d,e.length)):(h=Math.floor((d-1)/e.length),y=c(d-1,e.length));for(var l=[],f=n;f<r;f++){var b=a[f];i(b)&&l.push(b)}var m=void 0;m=h<0?l.slice(h)[0]:l[h];var w=e[y],v=D(o.yearordinal+m),g=Y(v,w);p(s,g)||s.push(g)}return _(s),s}function Nt(t,e){var n=e.dtstart,r=e.freq,o=e.interval,a=e.until,s=e.bysetpos,u=e.count;if(0===u||0===o)return It(t);var h=et.fromDate(n),y=new _t(e);y.rebuild(h.year,h.month);for(var c=function(t,e,n){var r=n.freq,i=n.byhour,o=n.byminute,a=n.bysecond;if(Q(r))return function(t){var e=t.dtstart.getTime()%1e3;if(!Q(t.freq))return[];var n=[];return t.byhour.forEach((function(r){t.byminute.forEach((function(i){t.bysecond.forEach((function(t){n.push(new tt(r,i,t,e))}))}))})),n}(n);if(r>=Pt.HOURLY&&f(i)&&!p(i,e.hour)||r>=Pt.MINUTELY&&f(o)&&!p(o,e.minute)||r>=Pt.SECONDLY&&f(a)&&!p(a,e.second))return[];return t.gettimeset(r)(e.hour,e.minute,e.second,e.millisecond)}(y,h,e);;){var d=y.getdayset(r)(h.year,h.month,h.day),l=d[0],b=d[1],m=d[2],w=jt(l,b,m,y,e);if(f(s))for(var v=Rt(s,c,b,m,y,l),g=0;g<v.length;g++){var k=v[g];if(a&&k>a)return It(t);if(k>=n){var E=Ct(k,e);if(!t.accept(E))return It(t);if(u&&!--u)return It(t)}}else for(g=b;g<m;g++){var T=l[g];if(i(T))for(var x=D(y.yearordinal+T),O=0;O<c.length;O++){var S=c[O];k=Y(x,S);if(a&&k>a)return It(t);if(k>=n){E=Ct(k,e);if(!t.accept(E))return It(t);if(u&&!--u)return It(t)}}}if(0===e.interval)return It(t);if(h.add(e,w),h.year>9999)return It(t);Q(r)||(c=y.gettimeset(r)(h.hour,h.minute,h.second,0)),y.rebuild(h.year,h.month)}}function At(t,e,n){var r=n.bymonth,i=n.byweekno,o=n.byweekday,a=n.byeaster,s=n.bymonthday,u=n.bynmonthday,h=n.byyearday;return f(r)&&!p(r,t.mmask[e])||f(i)&&!t.wnomask[e]||f(o)&&!p(o,t.wdaymask[e])||f(t.nwdaymask)&&!t.nwdaymask[e]||null!==a&&!p(t.eastermask,e)||(f(s)||f(u))&&!p(s,t.mdaymask[e])&&!p(u,t.nmdaymask[e])||f(h)&&(e<t.yearlen&&!p(h,e+1)&&!p(h,-t.yearlen+e)||e>=t.yearlen&&!p(h,e+1-t.yearlen)&&!p(h,-t.nextyearlen+e-t.yearlen))}function Ct(t,e){return new ht(t,e.tzid).rezonedDate()}function It(t){return t.getValue()}function jt(t,e,n,r,i){for(var o=!1,a=e;a<n;a++){var s=t[a];(o=At(r,s,i))&&(t[s]=null)}return o}var Wt={MO:new r(0),TU:new r(1),WE:new r(2),TH:new r(3),FR:new r(4),SA:new r(5),SU:new r(6)},Ht={freq:Z.YEARLY,dtstart:null,interval:1,wkst:Wt.MO,count:null,until:null,tzid:null,bysetpos:null,bymonth:null,bymonthday:null,bynmonthday:null,byyearday:null,byweekno:null,byweekday:null,bynweekday:null,byhour:null,byminute:null,bysecond:null,byeaster:null},qt=Object.keys(Ht),Pt=function(){function t(t,e){void 0===t&&(t={}),void 0===e&&(e=!1),this._cache=e?null:new lt,this.origOptions=nt(t);var n=rt(t).parsedOptions;this.options=n}return t.parseText=function(t,e){return G(t,e)},t.fromText=function(t,e){return $(t,e)},t.fromString=function(e){return new t(t.parseString(e)||void 0)},t.prototype._iter=function(t){return Nt(t,this.options)},t.prototype._cacheGet=function(t,e){return!!this._cache&&this._cache._cacheGet(t,e)},t.prototype._cacheAdd=function(t,e,n){if(this._cache)return this._cache._cacheAdd(t,e,n)},t.prototype.all=function(t){if(t)return this._iter(new q("all",{},t));var e=this._cacheGet("all");return!1===e&&(e=this._iter(new C("all",{})),this._cacheAdd("all",e)),e},t.prototype.between=function(t,e,n,r){if(void 0===n&&(n=!1),!T(t)||!T(e))throw new Error("Invalid date passed in to RRule.between");var i={before:e,after:t,inc:n};if(r)return this._iter(new q("between",i,r));var o=this._cacheGet("between",i);return!1===o&&(o=this._iter(new C("between",i)),this._cacheAdd("between",o,i)),o},t.prototype.before=function(t,e){if(void 0===e&&(e=!1),!T(t))throw new Error("Invalid date passed in to RRule.before");var n={dt:t,inc:e},r=this._cacheGet("before",n);return!1===r&&(r=this._iter(new C("before",n)),this._cacheAdd("before",r,n)),r},t.prototype.after=function(t,e){if(void 0===e&&(e=!1),!T(t))throw new Error("Invalid date passed in to RRule.after");var n={dt:t,inc:e},r=this._cacheGet("after",n);return!1===r&&(r=this._iter(new C("after",n)),this._cacheAdd("after",r,n)),r},t.prototype.count=function(){return this.all().length},t.prototype.toString=function(){return yt(this.origOptions)},t.prototype.toText=function(t,e,n){return function(t,e,n,r){return new B(t,e,n,r).toString()}(this,t,e,n)},t.prototype.isFullyConvertibleToText=function(){return V(this)},t.prototype.clone=function(){return new t(this.origOptions)},t.FREQUENCIES=["YEARLY","MONTHLY","WEEKLY","DAILY","HOURLY","MINUTELY","SECONDLY"],t.YEARLY=Z.YEARLY,t.MONTHLY=Z.MONTHLY,t.WEEKLY=Z.WEEKLY,t.DAILY=Z.DAILY,t.HOURLY=Z.HOURLY,t.MINUTELY=Z.MINUTELY,t.SECONDLY=Z.SECONDLY,t.MO=Wt.MO,t.TU=Wt.TU,t.WE=Wt.WE,t.TH=Wt.TH,t.FR=Wt.FR,t.SA=Wt.SA,t.SU=Wt.SU,t.parseString=it,t.optionsToString=yt,t}();var Ft={dtstart:null,cache:!1,unfold:!1,forceset:!1,compatible:!1,tzid:null};function zt(t,e){var n=[],r=[],i=[],o=[],a=ot(t),s=a.dtstart,u=a.tzid,h=function(t,e){void 0===e&&(e=!1);if(!(t=t&&t.trim()))throw new Error("Invalid empty string");if(!e)return t.split(/\s/);var n=t.split("\n"),r=0;for(;r<n.length;){var i=n[r]=n[r].replace(/\s+$/g,"");i?r>0&&" "===i[0]?(n[r-1]+=i.slice(1),n.splice(r,1)):r+=1:n.splice(r,1)}return n}(t,e.unfold);return h.forEach((function(t){var e;if(t){var a=function(t){var e=function(t){if(-1===t.indexOf(":"))return{name:"RRULE",value:t};var e=(i=t,o=":",a=1,s=i.split(o),a?s.slice(0,a).concat([s.slice(a).join(o)]):s),n=e[0],r=e[1];var i,o,a,s;return{name:n,value:r}}(t),n=e.name,r=e.value,i=n.split(";");if(!i)throw new Error("empty property name");return{name:i[0].toUpperCase(),parms:i.slice(1),value:r}}(t),s=a.name,h=a.parms,y=a.value;switch(s.toUpperCase()){case"RRULE":if(h.length)throw new Error("unsupported RRULE parm: ".concat(h.join(",")));n.push(it(t));break;case"RDATE":var c=(null!==(e=/RDATE(?:;TZID=([^:=]+))?/i.exec(t))&&void 0!==e?e:[])[1];c&&!u&&(u=c),r=r.concat(Zt(y,h));break;case"EXRULE":if(h.length)throw new Error("unsupported EXRULE parm: ".concat(h.join(",")));i.push(it(y));break;case"EXDATE":o=o.concat(Zt(y,h));break;case"DTSTART":break;default:throw new Error("unsupported property: "+s)}}})),{dtstart:s,tzid:u,rrulevals:n,rdatevals:r,exrulevals:i,exdatevals:o}}function Kt(t,e){return void 0===e&&(e={}),function(t,e){var n=zt(t,e),r=n.rrulevals,i=n.rdatevals,o=n.exrulevals,a=n.exdatevals,s=n.dtstart,u=n.tzid,h=!1===e.cache;if(e.compatible&&(e.forceset=!0,e.unfold=!0),e.forceset||r.length>1||i.length||o.length||a.length){var y=new Gt(h);return y.dtstart(s),y.tzid(u||void 0),r.forEach((function(t){y.rrule(new Pt(Bt(t,s,u),h))})),i.forEach((function(t){y.rdate(t)})),o.forEach((function(t){y.exrule(new Pt(Bt(t,s,u),h))})),a.forEach((function(t){y.exdate(t)})),e.compatible&&e.dtstart&&y.rdate(s),y}var c=r[0]||{};return new Pt(Bt(c,c.dtstart||e.dtstart||s,c.tzid||e.tzid||u),h)}(t,function(t){var e=[],n=Object.keys(t),r=Object.keys(Ft);if(n.forEach((function(t){p(r,t)||e.push(t)})),e.length)throw new Error("Invalid options: "+e.join(", "));return W(W({},Ft),t)}(e))}function Bt(t,e,n){return W(W({},t),{dtstart:e,tzid:n})}function Zt(t,e){return function(t){t.forEach((function(t){if(!/(VALUE=DATE(-TIME)?)|(TZID=)/.test(t))throw new Error("unsupported RDATE/EXDATE parm: "+t)}))}(e),t.split(",").map((function(t){return N(t)}))}function Xt(t){var e=this;return function(n){if(void 0!==n&&(e["_".concat(t)]=n),void 0!==e["_".concat(t)])return e["_".concat(t)];for(var r=0;r<e._rrule.length;r++){var i=e._rrule[r].origOptions[t];if(i)return i}}}var Gt=function(t){function e(e){void 0===e&&(e=!1);var n=t.call(this,{},e)||this;return n.dtstart=Xt.apply(n,["dtstart"]),n.tzid=Xt.apply(n,["tzid"]),n._rrule=[],n._rdate=[],n._exrule=[],n._exdate=[],n}return j(e,t),e.prototype._iter=function(t){return function(t,e,n,r,i,o){var a={},s=t.accept;function u(t,e){n.forEach((function(n){n.between(t,e,!0).forEach((function(t){a[Number(t)]=!0}))}))}i.forEach((function(t){var e=new ht(t,o).rezonedDate();a[Number(e)]=!0})),t.accept=function(t){var e=Number(t);return isNaN(e)?s.call(this,t):!(!a[e]&&(u(new Date(e-1),new Date(e+1)),!a[e]))||(a[e]=!0,s.call(this,t))},"between"===t.method&&(u(t.args.after,t.args.before),t.accept=function(t){var e=Number(t);return!!a[e]||(a[e]=!0,s.call(this,t))});for(var h=0;h<r.length;h++){var y=new ht(r[h],o).rezonedDate();if(!t.accept(new Date(y.getTime())))break}e.forEach((function(e){Nt(t,e.options)}));var c=t._result;switch(_(c),t.method){case"all":case"between":return c;case"before":return c.length&&c[c.length-1]||null;default:return c.length&&c[0]||null}}(t,this._rrule,this._exrule,this._rdate,this._exdate,this.tzid())},e.prototype.rrule=function(t){Qt(t,this._rrule)},e.prototype.exrule=function(t){Qt(t,this._exrule)},e.prototype.rdate=function(t){$t(t,this._rdate)},e.prototype.exdate=function(t){$t(t,this._exdate)},e.prototype.rrules=function(){return this._rrule.map((function(t){return Kt(t.toString())}))},e.prototype.exrules=function(){return this._exrule.map((function(t){return Kt(t.toString())}))},e.prototype.rdates=function(){return this._rdate.map((function(t){return new Date(t.getTime())}))},e.prototype.exdates=function(){return this._exdate.map((function(t){return new Date(t.getTime())}))},e.prototype.valueOf=function(){var t=[];return!this._rrule.length&&this._dtstart&&(t=t.concat(yt({dtstart:this._dtstart}))),this._rrule.forEach((function(e){t=t.concat(e.toString().split("\n"))})),this._exrule.forEach((function(e){t=t.concat(e.toString().split("\n").map((function(t){return t.replace(/^RRULE:/,"EXRULE:")})).filter((function(t){return!/^DTSTART/.test(t)})))})),this._rdate.length&&t.push(Jt("RDATE",this._rdate,this.tzid())),this._exdate.length&&t.push(Jt("EXDATE",this._exdate,this.tzid())),t},e.prototype.toString=function(){return this.valueOf().join("\n")},e.prototype.clone=function(){var t=new e(!!this._cache);return this._rrule.forEach((function(e){return t.rrule(e.clone())})),this._exrule.forEach((function(e){return t.exrule(e.clone())})),this._rdate.forEach((function(e){return t.rdate(new Date(e.getTime()))})),this._exdate.forEach((function(e){return t.exdate(new Date(e.getTime()))})),t},e}(Pt);function Qt(t,e){if(!(t instanceof Pt))throw new TypeError(String(t)+" is not RRule instance");p(e.map(String),String(t))||e.push(t)}function $t(t,e){if(!(t instanceof Date))throw new TypeError(String(t)+" is not Date instance");p(e.map(Number),Number(t))||(e.push(t),_(e))}function Jt(t,e,n){var r=!n||"UTC"===n.toUpperCase(),i=r?"".concat(t,":"):"".concat(t,";TZID=").concat(n,":"),o=e.map((function(t){return R(t.valueOf(),r)})).join(",");return"".concat(i).concat(o)}return e})()));
//# sourceMappingURL=rrule.min.js.map
;
function tzlookup(Y,W){var X="XKXJXJXIXIXSXSXRXRXQXQXP##U;U;U;#$UZUZUZUZUZXHXGXGXTXTXXXXXYXYXZXZY#Y#Y$Y$Y%Y%Y&Y&Y'Y'XUXUXVXVXWXKXJXJXIXIXSXSU:U$#%#&V,#'U;#(#)UZUZUZUZUZ#*UZXGXGVPVPVP#+YIYIYIYI#,W@W@W@W@W@W@Y&X/X/X/X/X/XVXWVTUV#-T,T,#.U:U:#/#0#1#2#3U;U;U;UZUZUZUZ#4#5YJYJXGYJ#6#7#8YIYIYI#9X1#:W@W@W@#;X/X/#<#=#>#?#@VTVT#A#B#CT,T,#D#E#F#G#H#IV,#J#K#L#MUZUZUZUZX9X9#N#OYJ#P#Q#R#SYI#T#U#VX1#W#XW@W@#Y#ZX/$#$$$%$&$'$($)$*$+$,T,T,$-$.$/U$$0$1$2$3$4$5$6$7UZUZXLXLXH$8$9$:$;$<$=$>YI$?$@$A$B$C$D$E$FW6$G$H$I$J$K$LW;$MT+T+T+XJXIXIXSVB$N$O$P$Q$R$S$T$U$V$WV7XMXLXLXHY6$X$Y$Z%#%$%%%&%'%(%)VR%*%+%,%-%.%/%0%1%2%3%4W;XVT+XKXJXJXIXIXSXSUC%5%6%7TN%8%9%:%;U0XMXMX3X3XH%<%=%>%?%@%A%B%C%D%E%F%G%HX+%I%J%KWX%L%M%N%OXUXVXVXWXKXJXJXIXIXSXSUC%P%Q%RTN%SUUXOX4XNXMXMXLX3X8%T%US2%V%W%X%Y%Z&#&$&%&&&'WXWXWXWXWX&(&)X(XUXUXVXVXW&*ZCZCXIXIXSXSXR&+&,&-&.&/&0UTXNXNXMXMXLXL&1&2&3S2&4T(&5&6WT&7&8&9&:&;&<&=&>&?&@&AX(X(XUX(XVXVXWXKZCZCZCXIXSXSXRUK&B&C&D&E&F&G&HXNXMXMXLX6&I&J&K&L&M&N&O&P&Q&R&SWHW?W?&T&U&V&W&X&YY'X(ZUXUXVZYXWXKXJXJXIXIXSXSXRXRXQXQ&Z'#'$'%'&''XMXMXLX6'(')'*'+','-'.'/'0'1VQXZW?'2Y$'3'4'5'6WGZPZ9'7'8ZH'9XWXKXJZEZEXIXSXSXRXRXQXQZ?':';'<'='>'?XMXLUWXH'@'A'B'C'D'E'F'G'HXZXZZ1W*Y$'I'J'K'L'M'NW8Z9'O'P'QZWZDZDXJZEXIXSXSXRXRXQXQZ?'R'S'TUG'U'V'W'XXLXHXHXGSS'Y'Z(#($(%XYZ0XZ(&Y#Y$Y$W7('((()W8(*ZS(+ZA(,(-(.(/ZTZE(0(1XSXRXRXQXQXPUBUB(2(3(4(5(6(7XLXHX;XGXGSP(8(9(:(;(<Z2XZY#Y#Y$Z-Y%(=(>(?(@(A(B(CZA(D(E(FZLZT(GZV(HXSXRXRXQXQXPXPUB(I(J(K(L(MXLV3XHXHX;XG(N(O(P(Q(RZ*(SZ2Y#Y#Y$Y$Y%Y%XEXE(T(UX>X>ZN(VZ=(WXJXJZVZVZ@(XZQZ:Z:Z:XPXPV1(Y(Z)#V3V3XLXLXHXHXGXGT*)$)%)&Z*Z*XZXZY#Y#Y$Y$Y%Y%XEXE)')()))*XV)+XWZ6XJXJXIXIXSXSXRXRZ:XQXPXPV1),)-).V3XMXLXLXHX;XGXGXTSG)/SGXYXYXZXZY#Y#Y$Y$Y%Y%XE)0)1)2)3XFXCZ6Z6Z8XJXJXIXIXSXSXRXRXQXQXPXPTR)4)5T0XMXMXLXLXHX;XGXGXTXTXXXXXYXYXZXZY#Z/Y$Y$Y%Y%Y&Y&Y')6)7XDXVZ6Z6XKXJXJXIXIXSXSXRXRXQXQXPXP)8)9):X<XMXMXLXLXHXHXGXGXTXTXXSGSGZ/Z/XZZ/Y#Y$Y$Y%Y%Y&Y&Y'Y'XUXUXVZ6Z6XKXJXJXIXIXSXSXRXRXQXQXPXPV+);)<X<XMX:X:X:XHXHXGXGXTXTXXXXXYXYXZXZY#Y#Y$Y$Y%Y%Y&Y&Y'Y'XUXUVIZ6XWXKXJXJXIXIXSXSXRXRXQXQXPXPVLVL)=)>T;T;XLXLXHXHXGXGXTXTVMVMVMVM)?VJVJVG)@VOVFVFVFVHVHVHVHVH)AVKXWXKXJXJXIXIXSXSXRXRXQXQXPXPVLVLT;T;T;T;)BVL)CY()DVNVNVN)EVMVMVM)FVJVJ)G)HVO)I)J)K)L)M)N)O)P)QVKVKVKVKVKVKXIXSXSXRXRXQXQXPXPVLVLT;T;T;T;)RVL)SY()TVNVNVN)UVMVMVM)VVJVJ)W)XVOVOVO)YXEXEXEXEXE)ZVKVKVKVKVKVKVKVKVKVKVKVKVKVKVK*#*$*%*&*'*(*)***+*,*-*.*/*0*1*2*3*4*5*6*7*8*9*:*;*<*=*>*?*@*A*B*CVKVKXPXPV,*CXNXNU;UZ*BTH*CTHTHV,THV,V,*BV,*CU;*CV>V>*CUZ*DUZUZUZTV*DVP*DVPXXY#W@YIY#XJT,UVT,XSXS*B*CU$U$*C*D*DTH*ETHTH*ETHTH*EV,THTHV,*E*F*GUZ*GUZ*HUZUZV4XHVPVPYJ*GYJYJ*G*HXXXX*HYIYIX1YI*H*HW@X1*IW@*I*J*KX/*KX/*L*L*MX.*N*N*OWZWZ*OWZWZWZXVXVWZ*OVTVTVTUV*NUVUVUVUVT,UVT,*MVC*NVC*NU:VC*OU:U:*OU:U$*OU$U$*O*PU$U$THV,U$V,V,*OV,*P*PU;*Q*RU;U;*RU;U;U;U;*RX9XHXHX7XGXGX7YBYJ*PYJ*QYWYWYW*Q*QY9Y9*R*RYIYIYIYIYI*RYIYIYI*R*S*S*TX1X1X1X1*T*U*UW@*VW@*VX/*W*XX/X/*XX/X/*XX/*Y*Y*ZW>+#+#WZ+$WE+$+%WEWE+%+&WE+'VTVTW;+'VTVT+'VTXKUVXKT+UVUVT+UV+%T,UVT,VE+%XSV5+%VB+&VB+&+'VB+(+(V.+)+*V.VD+*VDVD+*VDVDV,+*V@++U;++U;V@V@++V@V@++U*+,U*XNXNU*V7YBYBXH++YBYB++YBXGYJYB+++++,+-+.YW+.+/+0+0+1+2+3YIYI+3YI+3+4+5+6+6X1+7X1X1X1+7+8X1+8+9+:+:+;+<+=+=+>+?+@W@W@W@+@+@+AW6W6W6+A+BW)X/X/+B+CX/+CX/X.X.X.X.+CX.WEWUXUWE+BXUW;W;W;W;T+VB+A+B+C+C+D+E+F+F+GTYTYV.VD+G+HVDVDTN+HV@V@+H+I+IV@V@V@V@V@V@+IV@+I+J+K+KV7+LV7+L+MYKYK+M+NYK+O+O+P+Q+R+R+S+T+U+U+V+W+X+X+Y+Z,#,#,$,%,&,&,',(,),),*,+VV,+,,,-,.VR,.VRVR,.,/,0X+,0,1,2X*X*,2X*X*,2,3X*X*,3,4X*,5,5,6WXWX,6,7,8,9X.,9X.,:WUXUWUWEWZ,9,:WZ,:,;UC,<,<TYTYTYTY,<TYTN,<,=,>,?,?,@UUUU,@UUUUUU,@U0XNXNXH,@XHY@,@,A,BYD,B,CYDYD,C,DYOYO,D,EYO,F,F,G,H,I,I,JY;Y;,J,KY;,L,L,M,N,O,O,PVW,Q,Q,R,S,T,T,U,V,W,W,X,YX+X+,YWXWX,Y,ZWXWX,Z-#WXWXWX-#WX-$-$X.-%Y'X.X(X(X(-$WEXUXUUC-$-%-&-&TY-'-(-(TN-)TNTN-)TN-*XH-*XHS<-*-+S<-,-,---.-/YOY,T(T(Y,-.-/S;-/-0S;-1-1-2-3-4-4X&-5X&X&-5X&X&-5-6-7-8-8-9-:-;-;-<-=->WXWWWXWW-=X(X(X(ZJZCXKZCV?-<XRUK-<-=UK->->-?-@-ATNTN-AUMTN-AUM-B-BUT-CUTXHX5XHSC-B-C-DT$S2S2-D-E-ET(-F-G-GS;-HS;S;-HS;-I-I-JWT-KX&-K-L-M-MW<-NW<-N-O-PW?W?-PW?W?-P-QW?-R-R-S-T-U-UWX-V-WWXWX-WWXWXWX-W-XWXX(-XX(UK-XUKXQ-X-YUNUNUNUMUN-Y-YU1-ZV=-Z.#.$.%.%V2.&.'VAT-.'.(XH.(X6.).)T$.*T$.*S4.+S4.+.,S4T#.,T#T#T#SZ.,SZSZ.,SJ.-SJ.-SJSJ....WT./.0WTWT.0VQ.0WH.1WHW?.1W?Y$.1X0X0X0.1.2.3.4.4WX.5.6.6X#WX.7.7Y&WGY&XP.7XPXP.7UFXPTQTFTFV$.7TF.7.8TKTK.8TK.9TAXNU/XNXH.8XHS7.8.9.:.;.;.<.=.>.>.?.@SM.@.ASM.B.BSZ.C.DSJSJ.D.ESJ.E.FS1.F.GS1.H.H.ISWSWW?W?W?.IW?.IW?.J.J.K.L.M.MW3W3W3.M.N.OWGZBXUZ9Z9XUXUZ9ZRZHZH.MZHTQV$Z?XP.LTF.MTFTF.MTF.NTK.N.O.P.P.Q.R.S.SXMTBTBSD.SXHXHS/.SXGXG.SSMXGT'.SSB.T.U.U.V.WSL.W.X.Y.ZSH.Z/#/$S1/$SYSW/$SWSWXYW?W7Y$W7/#/$W7/%W7W7W7/%/%/&/'WFWG/'WF/(ZPZP/(/)Z9ZRXUZRZRZFXVXVZHZHXVZWZ?UBXPUB/%/&/'UB/'/(/)/*/*V0/+V0TB/+TB/,U(U(U(/,U(UWU(UWSN/+SN/,/,/-/./////0SQ/1/1/2S@S@/2/3/4XYY#Z1Z+Z+W7WOW7/3/3WF/4WFWFW8WF/4W8/4W8/5ZSZ7ZS/5ZKZWXVXVZWZWZ>Z>Z>Z<ZZ/3/3ZT/4/5ZEXIZVZVZIZIZVZV/3/4UB/5/5/6UA/7/7/8TTTT/8/9/:/;/;/<T?/=/=XLT?XLSP/=SPSPSQ/=/>/?/?S@/@/AS@Z.ST/AZ0Z0/AZ*/AW7Y%Y%/AWFY&Y&WF/AXEXE/A/B/CX@/C/DX@X>/DZSX>XUZS/DZSZSZAXV/DZAXWZ>XWZ=Z=ZX/CZXZVZV/CZVZVZVZV/CUB/CUB/DUAUA/D/E/E/F/G/H/HV3/IV3V3/IV3V3XT/IXTT*/ISPT*/J/J/KSE/L/L/M/NSTSTZ*XYZ*XZZ2Z4Z2/LX@/MX@X@X>/MX>Z;Z;ZN/MZXZXZ6XKZ@ZQXSXSXOV1V1/K/K/L/MT2/M/N/O/PT*/P/Q/R/R/SSG/T/TST/UXX/UX@/VX=X@X>X=/VX>X>/V/WX>X>/W/XZNZNZMXVV1/WV1/X/X/Y/Z0#0#0$0%0&SG0&SGSGXE0&XEXE0&X=Y'X=X=0&X=0'XFXF0'0(0(0)0*T1T70*0+T7Y'0+Y'Y'0+0,XBXBXOTRXOV+0+0,0-0.0.XNT6X<V+0.XOV+T;0.XNXNV+V+T;T;0-T;T;T;XZXZ0-VJY$Y$VGVOXVXV0,VKXLXL0,VLXH0,VL0-0-SG0.SG0.VM0/VM0/VJ00VJ00VG01VGVGVOVGVO0001VOVO0102VOVO020304XE0405XEXE0506XEXE0607XEXE0708XEXE0809XEXE09VK0:VK0:VL0;VLVL0;VL0<0<SG0=SG0=VM0>VM0>VJ0?VJ0?VG0@VGVGVOVGVO0?XE0@XE0@VK0AVK0AVLVKVKVLVLVKVKT;T;VKVKT;T;VKVKT;T;VKVKT;T;VKVK0<VLVKVKVLVLVKVKVL0;VKVKY(Y(VKVK0:SGVKVKVNVNVKVKVNVNVKVKVNVNVKVK07VMVKVKVMVMVKVKVMVMVKVKVMVMVKVK04VJVKVKVJVJVKVKVJVJVKVK02VGVKVKVGVOVKVKVOVOVKVKVOVOVKVKVOVOVKVK0.XEVKVKXEXEVKVKXEXEVKVKXEXEVKVKXEXEVKVKXEXEVKVK0)VKVKVKXPXPV,U;XQXQU$THU$THU$THV,U;V,U;V,U;V,U;U;U;U;UZU;U;UZUZV>UZV>V>TVTVUZUZXXXXVPYIT,TWT,TWTWU:VCU:U$U$THTHU$U$THTHU$THU$THU$THTHTHV,V,THTHV,V,THTHV,U;V,U;V,V,THV,V,U;V,U;UZUZUZV4UZV4UZUZYJYJYWYWYJYJ/IY9YJYJY9YI/HYIYIYIYIX1/HX1X1W@X1X1X1W@X1X1W@X/W@X/W@W@W@X/W@X/X/X/Y'X/X.X.X/X.X/X.X/X/X.X.X/X/X.X.X.X.X.WZX/X/X.WZX/X/WZWZX/XUWZWZWZVTVTVTVTVTVTUVT,TWT,TWT,TWT,TWVCU:VCVCVCU:VCVCU:U:VCU:THTHU$U$THTHU$U$THTHU$THV,U;T>T>T>T>V,U;U;U;T>U;T>U;U;U;U;U;U;V@U;U;V@V@U;XNU*XNYJYJ/*YWYWYW/*YWYW/*/+/,YWY9/,Y9Y9Y9/,/-YIYI/-YIYIYIYI/-YIYIYIX1YIYIX1X1YIYIX1X1/*X1X1X1X1X1X1/*X1X1/*X1W@W@X1W@X1W@X1W@W@X/W@X/W@W6W6W6X/X/W6X/X/X/X//%X.X.X/W>X//$X/W>X.X.W>W>WZWZW>X,W>X,X.X.WZWZX,WZX,WEX.X.WZWZWZWEWZWZWEWEWZVTWEWEVTVTWEW;WEW;W;W;W;VTW;W;VTVTW;VTUVT,XJXJVBU=U=V5.NVBV5VBV5V5VBVBU'U'VBVBU'U'TXTXVBTXVBVBU$V.U$V.U$V.U$.IV.V.V<V.V..HV..IV,V,VDV,V,U;V,U;V@U;V@V@V@V@U;V@V@U;V@V@U;V@V@V@V@V@U*U*Y6.BY6Y6.BYB.C.DXGXGY).DYJ.D.E.F.FYW.GYW.G.HY.Y..H.IY..J.J.K.L.M.M.NZ'Z'.N.OZ'Z'.OYX.P.Q.Q.R.SYI.S.T.U.V.V.WYGYG.WYI.X.YYIY>YI.Y.Y.Z/#/$/$/%/&/'YI/'/(/)/)X1/*/+/+X1/,X1X1X1/,WRX1X1WRVRX1X1WLWL/*/+VRVRWLWLVRVR/*X)/+/,X)X)/,X)/,WKVR/-WKWKW%/-X)X)X)/-X)W@X)W@/,/-/.//WJ///0/1W@/1W@W@W@W@/1W6W@W@W6W6W6X/W)W)W6W6W6W)W)X/W)/.X/X//.X/X/X.X.X.X.WUX.WUWEWEW;W;VBVB/+VBVBUCXRUC/*UCUCUCVB/*/+/,U$U$/,/-UCUCUC/-TYTYUCTYU$V<U$V<V<V.V<V.TY/*TYTYTNTN/*TN/*TNTN/+/+TZ/,/-V@V@/-/.V@U;V@V@V@/-/.//TDTDV@TD/.UPUP//U0U0U0U)TD/.V7V7V7V7U)UO/-YBYB/.YBYB/./////0YK/1/1/2/3/4YK/4YK/5Y.Y./5Y.Y./5/6/7/7/8/9/:/:/;/</=/=Z'/>/?Z'Z'/?/@/@/A/B/C/C/D/E/F/F/G/HY?/H/IY?Y?/I/JY1Y1/J/KY1/L/L/MY?Y?/MYI/N/OY?Y?Y?/OY?Y?/O/PYIYI/P/Q/Q/R/SZ&/S/TYIYI/T/UYIYI/UYSZ&/V/V/WWMWM/W/XYI/YVXVXVX/Y/YX1WMVV/Y/ZVVVVVXVV/Z0#X1WRVVWRWRVRWRWRVVVVWSWSVRVRWSWSW%/WVRVRW%W%VRVRW%W@W%W%VRVR/UX+W@W@W5W5W@W@W5X*W5W5X+W5W6W6X*X*W6W6/QX*/QW)W)W)W)W)X*X*W)W)/P/QX*WXWXWX/PWXWXWXWXWXWX/PX/X//PX//PX.X.X.WX/PWXWX/PWX/Q/RX.WUX.WUX.WUX./QWZW;WZWZWEWZWEWEUC/OUC/PTGTG/P/QUC/QUCTY/QTY/RTY/RTNTNTNTN/RTN/STZTZ/S/TTN/TTN/U/UUU/VUUV@/V/W/X/X/YUUUU/YUUUUUU/YU0XNXNYDYDYD/YYDYD/YYDYD/YYD/Z/ZYD0#YDYKYK0#0$YK0$YKYK0$YO0%0&0&0'YOYO0'0(0)0*0*0+0,0-0-0.Y,Y,0.0/000101020304Y,04Y,05Y;Y;05Y;XXYTY;Y;YT04Y;Y;YI04Y;05YIYI0506Y;06Y;07YIYI0708VUVUW#VU0708090:W#W#0:XYVUVUVWVUWVWVWV09VWVW090:WVWS0:WVWSWSWVVRVW09VW0:WV0:0;0<0<VR0=0>VRVR0>0?0?0@0A0B0B0CW/W/VRVR0C0DVRX+X+X+0CX+X+X+X+X*WXWXX*X*WXWXX*X*WXX*X*X*X*0@X*WX0@WXWXWXWX0@0@0AWP0BWX0B0C0DWPWP0DWWX(0DX(X(0D0E0F0GUC0GXRV?0GV&0HU20HTY0I0JV&0J0K0LTYTYTP0LTY0LTYTNTY0LTNTN0LUU0MUU0MUU0NUUXHY@XHS<0M0NS<0OYD0O0P0QS<0QS2S20QT)0RT)YO0RT)YE0RT)S2T(0RT(T(T(0R0SY,XXT(T(T(S;Y;Y;XX0R0R0S0T0U0U0V0WVS0W0XW+0Y0Y0ZVYVYVSVYWT0ZVYVYWTVY0YX&0ZX&0Z1#VY1$X&1$X&X&1$VW1%1&1&1'W:W:W:W:1'W:W:W:W:1'1'1(W:1)1)1*1+1,1,1-W<W<W<1-W<1.X+X+W<W?X+WXWXWX1,W?W?W?WXWXW?WXWWWW1+1,V?1,UKUKU2U21,U2TO1,TO1-UKUQUK1-1-UJ1.1/1/TN1011UQUQ11UN111213UQ13XPUQXP13UUXPUUXPUUU1U1UUUUUU12UU1213UTX5S<1314S<S<SC14SCSCSCT$T$S2T$S4S2S2S4S2S2T(S2T(S2T(S2S2T(T(T#T(T(1.T(S;T(S;T(S;1-1.1/WTS;1/S;S;1/10WTWT10X&11X&1112WTWTX&X&12X&1213W.1414X&WHWH14W<X&15X&W<WHXZW<W<W<141415W?W?W<15W?W?15W=W?1616WX1718WXWX1819191:W?1;WXWX1;W?W?WX1;X01;1<1=W?1=X0X0X0WXWXX0WX1<WX1=WXWXWXWX1=WXWX1=WXWXWX1=1>WX1>WX1?1?1@X#X(UK1@XQUN1@UNUNUNUN1@UNUNUN1@UNU-UM1@1ATJ1ATCU-1BU1U1TMTMU1UTU1U1XOXOV=TFU<1?U<XOUTU+U1V'V'1>XOXOV21>XOXOV*1>XNTK1>T.US1?1?SCT$T$XHT$S?1?SCT$T$T$T$T$S?T$T$S4T$S4T$S4T$S4S2S2S4S4S2S2S21:S2T#T#T#SZT(SZSZT(SJSZSJSZSJSZSJ16SJSJSJSJSJSJ1616WTSJWT16WTS3S3WT1617VQWTWTVQVQWTWTWTWHWHWHVQWHW?14W?Y$W,14Y$X0X0141516X-W$X-X-15W$16W$1617W$18W$18W$1919W3X-1:WXWXW3WX19WXY&Y&Y&WGWXWG18WGWGWG18U-XPXP1819U&UFV$TFV$TFXOXO1819TF19TF1:XN1:TKV;TK1:TKTK1:1;S?1<S?1<S7S>S4S4S41<S>S>1<SDS>1<1=S>S4S4S41=1=T%T%T%1=1>S/S/T%1>1?S01?T#T%T#1?T#1@SM1@T&1A1BT#T#SM1BT#SZSM1BSM1B1CSBSZSZ1CSZ1CSZSZ1DSZSZS5S5SJSJS5SHSJ1BSHSHSJ1BSJS1SJSHSHSH1A1BS1S11BVQ1C1DS1SWS1S1VQVQVQSWVQVQSWSW1AW*1BW*W?X0W?X0Y$X0W?W$X0W$X01@1@1A1BWN1BW$W$W$WNWNW$W3WN1AWN1BY&Y&W3WGWXWGY&WGWXWGW3WBZHZGZHZHV$V$TFXOXOTFU.U.TF1<TFTFTFTFTFUGTKU/TKTETKTKUGUGTETEUGTEU/18U/V%V%TLV%TLU/U/TEV0V%TLV0TBXMXM15XMSX15SXSX15S016S01617S0XGSM1718SBSSSBSN18SBSBSNS9S5S5S517S5S5SLS5SBS9S916S5S516SQSHSHSQ1616SQSQSQSQSQSQ16S1S1SHS115SI16SISISY16SYS1S1S1SWS1SWSWSWW$14W7WA14WAWAWA14WA1516W7WB16WOWBWB1617WBWG17WBWBWFWOWFWG16WFWFWFWFWFW8W8ZPW8W8ZPY'W8W8U.U.1314U.U.14UBUB14UBUBTFTFUBUBTFUGTFUGUBUBUBU%U%UGU%UGUGV0UGUGUGV0UGV0TBU(TBU(1-U(1.U(U(U(1.U(SN1.S9S91.1/1011S911S9SLSLSLSLSQ10SLSPSL10SQSLSQSLSQSQSQSQ1/SQ10SQ10SQSQ10SI11S@11SYS@12SYSY12SYSWSWSYXY1112S@S@W7WOW7W7WOWOWO11WOWFW7W7WFW8WFW8W8ZSW8ZSW8ZSW8ZSZ7Z7Z7ZAZZXKZZZ5Z<XJZOXJZOXJZ5ZOXJZTZOXJ1(V/UBUBV/U%V/1(UBUAUBUAUG1'UAV)V)UGV)TTV)1&UAUAUGV0TTTTV0V0TTTTTBTBTTT/T/U(T/U(TTT/TTV3T/0Y0ZT?U(U(T?T?0Y0Z1#1$T?1$T?T?1$1%UEUESPSPSP1%SQSQSQSRSPSRSRSR1#1$SRSR1$1%SRSRSR1%SR1&1&ST1'STZ.Z.XYZ3Z3Z*Z3Z*W7W7Z,Y%W71$Y&Y&WFW-WFW-W8W8Y'X@W8Y'X@X@Y'X@XEX@Y'W8X@X@W8ZSY'X>ZSZSX>X>ZAZAZSZSZAZAZ;Z;Z=Z=Z=ZXZTXIXIZVZVZVZVZ@UBUA0PUAV10PV10QUAUAUA0QUAT=0QT=TTTTUATITTTTTITIT=0OT=TITITI0OTI0OV3V3V30OV30PV30PT?0QT?SPSPT*T*SPSP0PT*T*SET*SESRSRSE0OSR0O0PSFSFSF0P0QSFSTSFSF0PSTSTSTSF0P0QSTXEX@XEX@XEX@XEX@X@0OX@X@Z;XVZNZNV1T10N0OT30OT70P0PT=T2T20P0Q0R0ST=T=0S0T0T0U0VV3T2T=T20V0V0W0XV3T*SET*SET*T*T*SGT*SGSGSGSESESE0U0USGSGSGSGSG0U0VSGST0VST0VSGSGSGXEX@XEX@XEX=XEX=X=X>X=XFX>X>XFXFX>X>XF0RX>X>0R0SX>XUXFXU0RT80S0T0TT50U0VT4T2T90VT2T2T20VT90VT7T70V0W0XT0T20X0Y0Z0ZV3UR1#1#1$T0T0URURT0XN1#SGSGSGXEXEXEXA0ZX=XAY'X=XFX=0ZX=0ZX=1#XFXFXD1#XFXF1#XFV1V1V11#1#T7T7T7V11#TRTRT0T01#T0T11#T1T1X=1#Y'Y'XDXDXBXB0ZXDXBXBTR0ZTRT60Z1#T6T6V+T6V+V+T6T60ZT60ZT1T6T6V+T;V+V+XNX<T;XNT;T;V+T;VMVJVMVJVHVKVHVKXLXLT;VLXHXHVLY(VLY(VLY(Y(SGY(SGY(SGY(SGVNVMVNVMVNVMVNVMVMVJVMVJVMVJVMVJVJVGVJVGVJVGVJVGVFVFVOVOVFVFVOVOVFVFVOVOVFVFVOVOVFVFVOXEVFVFXEXEVOXEVOXEVHVHXEXEVHVHXEXEVHVHXEXEVHVHXEXEVHVHXEXEVHVHXEXEVHVHXEXEVHVHXEXEVHVHXEXEVHVHXEXEVHVKXEVKXEVKXEVKT;VLT;VLT;VLT;VLVLY(VLY(VLY(VLY(Y(SGY(SGY(SGY(SGVNVMVNVMVNVMVNVMVMVJVMVJVMVJVMVJVJVGVJVGVJVGVJVGVOXEVOXEVOXEVOXEXEVKXEVKXEVKXEVKXOVLVKVLT;VLT;VLVLY(VLY(Y(SGY(SGVNVMVNVMVMVJVMVJVJVGVJVGVOXEVOXEXEVKXEVKYJYJ/V/WYJYJ/WYIYIX1YIYIYJYJYJ/VYJ/VYJYW/VY9Y9Y9XTY9/VYFY9Y9/VY9YW/VY9Y9Y9Y9/V/WY9/WYIYIYIYI/WYIYIYI/WY>YIX1X1X1X1X1/V/WX1X1X)X)X/X//VW6X/W>X/X/VBVBU=VBU$V<U$V<V.VDV.VDV./RV.V.Y6Y6Y6/RYBYB/RYB/R/SY6Y6Y:/SYBYBY)Y.Y)/SYJYJYJ/SYJY5Y5Y5Y5/RY5Y5/RYWYWYWYWYWY5YWY5Y5/Q/RY5Y5/R/SY5/SY5Y5YW/S/T/UY./UY./VYWYFYWYWYFY9YXYXYWYWYWYNYN/SYN/T/TYWY5Z'YWXTZ'Z'XTY=/SY=/SZ%Y=/TY9/TYXYXYNYNYN/TYN/TYNYN/T/UYXYI/UYIYIYI/UYIYN/VZ%Z%/VZ%Z%Z%Z%/V/V/WZ'/X/X/YYGYG/YYGYGYG/YYGYGYGYIYIYGYIYG/XYGYGYIYI/XYI/XY>/YYI/YY>Y>Y>Y>Y>Y>/YY>Y>YIY>Y>YP/XYPYIYIYI/XYIYIYI/XYI/XYIYIYZYZYZ/X/X/Y/Z0#0#0$YPYPYP0$YP0%Y>X10%X1YP0%0&0'X1X10'X10'0(0)0*0*X1X1X1X10*X1WRX1X1VRVRX1WLVR0)0)0*0+X)WLX)WLWKX)X)WKWKX)X)WKX)WKWKWLWKWK0'VR0(0(WKW%W%X)X)X)0(WK0(WKWK0(WJ0)WJWK0)W%W%W%0)W%W%0)0*W@W@0*WJW%WJWJW@WJW@W@0)W@W60)W6W6W6X/X/WXWXX/X/WXWXVBVB0'0(0(UCUCUCU$U$VBU$VBVB0'0(VBVB0(TSU$U$0(U$U$U$U$0(UCUCUC0(TNTN0(UX0(TNTYTN0(TNTNTNTN0(TNTNV@V@TZTZ0'TZTNTN0'TZ0(0)TZ0)TZTZ0)V@TZ0*V@V@UU0*V@UUV@UUUU0)UU0*V@V@UPUPUPU0UPU0U*V70(V7Y6Y6XGYBYBYBYKYKYB0&YK0'YBYBYKYKYBYBYB0&YBY)0&0'YK0'YKYKY)Y)0'0(0(0)0*Y.0*0+YKYK0+Y.0,0-YKYKYK0-0-0.YK0/Y.Y.0/Y.Y.0/0001Y.01Y.0202YM03YM03Y.0405Y.Y.05060607YO080809YOYOY.090:0;0;0<Z$Z$YO0<YOYO0<0=0>0?Z'Z'0?Z'YM0?0@0A0A0B0C0DZ'Z'0D0EZ'Z'0E0FZ$0FZ$0G0GY/0H0I0I0J0K0L0LY20M0N0N0OY2Y20O0PY20Q0Q0R0SY-0SY10TY10T0UZ'0V0V0WY?Y?0W0XY?Y?0XYGY?Y?YGYGY?Y?0W0XY1Y1Y?0XY1Y10X0YY10Z0ZY?Y41#1#1$1%1&1&1'1(Y?1(Y?Y?Y?YIYIY?1(Y?1(Y?Y?1(1)Y?Y?Y?1)YTYT1)Y?YTYTY?Y?YTYI1(1)Y?Y?YIYI1)YIYI1)1*1+1+1,1-1.Z&Z&YIZ&Y?Y?1-1.1.YIYIYIYI1.YI1/Z&1/10YI10YS111212YSWMWMYS12YSWM12X1WMWM1213YIYIWMWMY+13Y+Y+YIY+VXVXVUVUX1X111WMX1X1X111X1X111X1VX1112VU12VUVUVUW%W%12W%X+X+12X+X*12X*X*W6W612W)12W)WX1313WXWXWXW)WXWXWXWX12WXWX12X/WXWXX/X.X.X.WXX.WXWXX.X.WXWXWXWX1/WX1/X.10X.WUWUX(10UCTGTGTGTGTGUCUCTGTGUCUCTGTGTYTY1,TYTYTYTGTYTGTGTGTG1+TY1+TNTNTNTN1+TNTZTNTZTN1+TZTZ1+TZTZ1+1,1-1-1.1/U31/101112U312U313U31314UUV@V@V@1414V@15UU1516UUUUV@V@1617V@17UUUU17UUUUUU17U0U0U0YDYD1718YDYD1819YKYK19YK191:YDYD1:YD1;YD1;YDYDYD1;1<YDYD1<1=YDYDYK1=YK1>1>YO1?YOYKYKYK1?1?YO1@YOYOYOYO1@Z(Z(YOZ(1?1@Z(Z(YRYR1@YRZ(Z(YOYO1?1@YOYL1@Y-YRY-Y-1@Y-1A1A1B1C1DY-1D1EYUYYYYY,Y,1D1EY,Y,1EY11F1GY1Y11G1HYVYV1H1IYVYV1IYV1I1J1K1LY1Y11LXXYVYV1LY;YVXXY;Y;Y,1KY,Y;Y,Y,Y,1K1KY;1LY;YTYIXXXXYIYI1KYIX%X%Y;Y;X%X%X%1JX%1JX%X%1JX21K1LY;1LY;1M1MYI1NX%YIYI1N1O1OW#1P1QW#W#W#1Q1Q1RX&X&1R1SX&X&1SW#X&X&1S1TVWVWVWVWX&1TVWVW1T1UWVWV1UWVWVWV1U1VVW1VVWVWWVX$WV1V1V1WVWVWWVWVVWWV1VVR1WVRVRVRVR1WVRVR1W1X1X1Y1ZW'1Z2#W'W'X$2#2$2%2%2&2'2(2(W/2)W/W/W/2)W:2)2*2+W'W'W'W'X+2*W'W'W'W'2*W'W'W'W'X+X+X*X*WXWXX*WXWXWXWXWXWX2'WX2'2(WP2(WPWPWPWPWP2(2)WX2)WXWXWXWX2)WP2)2*WPWP2*WW2+WWX(WEX(WEUCUCUC2*2*TYV&V&UC2*UCUCV&V&2*V&UCUC2*2+UCUC2+2,V?2,V?V?TY2,V&TYV&2,V&V&V&2,V&2-V&2-V&V&U22-U2U22-2.U2U22.TYTOTPTYTNTNTNTNTN2-TN2-2.TN2/2/20TNUUTN20TN21TN21TN2222YDYD23YDYD23YDS<23S<S<YDYDS2S22223S<S<23S224S2S2S2S<S2S2T)23T)23T)24T)YOYOYEYET)T)S2T)22T(T(T(Y,22Y,23Y;Y;2324WI24WIWIY;Y;24Y;Y;24252626W+WIW&W+W+26W+XX26W92727W+2829292:S;W92:Y;W+W+2:2;W+W+W+2;W+2<2<2=2>VY2>VYVYVYWT2>WTWT2>X&2?2@VY2@2AX&VY2AVYVYX&X&2AX&2AX&VY2BX&2BX&X&2B2CX&2DX&W:2DW:2DW:W:W:VW2DW:W:W:2DW:W:X&2DX&X&W:W:W:W<W:2CW:W:2CW:W:W:W:W:2C2DW/W/2DW<W:W<W<W<2CW<W<W<W<W<W<W?W:W:W:2B2BW<2CW<2C2DW<2EW<2E2F2GW?W?2GW?WW2GWWX(2GX(X(X(V?U2V?2GUKU2UKUKTOV#TOTOTOTOTO2EUKUQUKUK2DTNTOUJTO2D2E2FUJUQUQUQTNTN2ETNUQ2EUQUQTNTN2ETNUQUNUQUNUQUQ2DUQUQ2DUQUQ2DUQUNUQ2DXPUJXP2DUUXPXPUUUTUUUTUUUTUUUTUUU1U1U1X5SCSCSCS<S<SCSCSCS2SCT$2>S;T(S;S;2>2?2@VSWTWTWTS;WTS;S;WTWTS;WTVYVYWTWTWC2<WT2=X&X&WTX&WTWTWT2<WT2<WTWT2<WQ2=2>X&X&2>X&WQX&W.W.X&2=W.2>W.2>W.WH2>X&2?XZX&2?X&2@X&W<X&W<2?W?W?W?W<2?W<2@2@W?W?W?W<W?W<W<W?2?W?2@W?2@W?W?W=WXW=W=W=W=W?W?W=W=2>W=2>W=W=2?W?X'2?2@W?W?W?2@2@2A2BW,2BW,W?W,X'X'2BW?W?W?W?2BW?W?W,2BW?W?2BW?W,2BW,2CW?X0W?X0X0WX2BWX2BWXX0X0WXWXWX2BWXWXW$WXWXWXWX2AWXWX2AWXWXWX2AWXWXX#Y&X#WXX#2@X#X#Y&2@X(UKUKUK2@UKUN2@UNUN2@UNUNUMUMUNU-UMTJ2?TJUM2?UMTJUM2?U-TCTCV=V=V=U<V'U<U<V'V2XOV2V2V*XOXO2;VAV:V:2;V6U@2<U,U,U#UIXHSCXH2;2;S?S?S?S2T#T#T#S;2:SJSJSJS3SJS3XYWTSJWTSJSJS3S3WTWTVQ27WT27VQVQW?W,W?W,W,X026X0WXWXX0X-X0X0W$W$24X-W$W$W$W$X0W$X023X0W$X-23W$W$W$X-W$23W$23W$W$WXWXW$WXW$W$Y%WX21W$X-W$21W3X-W3WX21WXWXX#X#Y&WGUN20XPU-U-V=U&U&V=V=2/20TK20TKTKTUU@20TKTFTKTKTKTKTK2/TKUIUIV;V9V(V(2.TKXHS?XHS6S?S?2-2.2.S?S7S7S?S4S?S4S4S4S>S4XH2,XHSDS>S4S>S/SDS>2+SXS4T%S4T%S4S4S4T%S4S4S/S/T%T%2(T%S02(S0S0S/S0S/2(T#T#2(T#T#T#T#2(2(SMSMSM2(T&SOT&S02(S0SOT&SMT&SM2'SMSMSMSMSBSM2'2'SB2(SZSM2(SMSBSZSZ2(SZ2(SZ2)SZSZSZSZS5SJSJSJSHSJS3SJS1S12&S1S12&S3S1S1S3VQS3S3S12%S1SAVQVQ2%XYW?W?2%W*W?W*W*W*W$W$2$Y%W$W$W$WN2#W$WNWNW$2#W$W$X02#X0W$X-W3WNW3WNW3W3W3TKTKTF1YU/XNU/V%TLTLTLTBSX1WSXSX1WS0S/S01WS0XGS01W1X1Y1Z1ZSM2#SMSMSMSBSBSMSB1Z2#SSSSSNSNS5S5S51ZS9SLS9SL1YS5SQSQSHSH1YSQSQSQSLSQSQSQSQ1XSQSISQ1X1XSISISISI1X1YSYW$W$WA1YW$W$W$WAWAWA1XWAW71XW7W71XW7W7W7WO1XWOWOY&W(WB1X1XWBWBWBWBWBWF1XWGWGWGWFXOU.UBU.U.U.1VU.U.U.1VUBUBU.UBUBTBU(TB1UT/U(T/U(U(U(U(1TSNS9SNS9S91S1T1US9S9SL1USP1UXTSP1USPSPSPS9SLSLSL1TSLSLSLSLSLSLSQSQ1SSQ1T1T1USQ1VSQS:SQ1VSISI1VS@1VS@S:S@1VSY1W1XS@SYS@S@SYSY1WSYS@SYS@S@SYXY1VXYWOWF1VWFUBV/UBUBV/V/V/UAUGUGUG1TV)V)V)1TT/T?T/T?1SV3V3V3U(V-1ST?V-V-T?1S1ST?T?T?T?1ST?UET?1ST?T?1S1T1U1VV-V-1VXLSPSPSP1VSQ1VSR1WSRSR1WSQSQS@SRSRS@S@1VS@SRSRSR1V1V1WST1XS8STS8STS8ST1WS8WFWF1WWFUBUB1W1X1XUA1YUAV1UAV1UAUAUA1XUAUAUA1XT=1XTITITITITI1XTI1XV3V3V3TIV3TI1X1XV3V3V3T?T?V31XV3T?V3V31WSPT*T*SRSRSE1WSRSRSRSFSRSFSFSFSE1USESESFSFSE1USTS8ST1U1USTSFSTSFSF1USFX@X>X@X>V1V1V1T8T4T4T8T4T3T7T3T71QT7T7T7T71QT7T7T1T1T11QT:T21QT2T41QT4T41QT2T1T2T2T2T21Q1QT=1RT=1RTIT=TITIV3V3V3T=T=T=1QT2T2T21QT=T21Q1RT2V3V3V31QV3V3V3SE1QSG1RSE1RSESGSG1RSG1S1SSGSUSGSGSGSG1SSGSVSGSGX>X>XFXFX>X>XFXF1P1QXFXFV1T8V1T8V1T8V1T51OT5T5T5V1T5V1T5V1T5T71NT5T51NT71NT21OT2T2T2T21OT9T2T91OT21O1PT01PT0T0T01PT0T0T01P1Q1RURT21R1S1T1TURURUR1TV3UR1U1U1VURV3T01VT0T01VURT01WSG1WSGSGXEXEXA1W1WXFXFXFXD1WXDXDXDXD1WXD1W1XXDXD1XXDXDXDV11XV11Y1YT7T7T7V1T7V1T1T0T01XT0T7T7T1T11WXDXDXDXDXDXDXBTR1VTRT6T1T1T61VT1T11V1WT6T6V+T6T1T1T6T6YW1UYWYW1UY91VY9YJYJ1V1WYJYJYJYWYWYWYJ1VYWY9Y9Y9YWYFYWYFYFY9YFY9YWY9Y9Y9Y9Y9Y91RY9Y9YIYIY9Y9YIYIYIYIY9YI1OY>Y>Y>1O1PX)X)X)1PX)X)X/X/X/W6VDVDV.VDY6Y6Y61N1NYBYB1O1O1PY6Y6YBYBY6Y6Y:Y:YBYB1N1O1P1QYJ1QYWYWY5YWY5Y5YJYW1PYWY.1PY.Y.1PY5Y.1QY5Y51QY.Y5Y5Y51Q1QYWY51RYWYWYWY5YWYWY.Y.Y5Y5Z'Y5Z'Z'1OZ'1OZ'1P1QYXYXYNYNYNYNYN1PYWYWY5YWZ'Y=Z'Z'Z%1NZ%Z%Y=Z%Y=Y=Y9Y9YXYXYNYN1LYNYN1LYNYNYXYIYXYXYIYIYX1KYIYI1KYIYXYXYNYNYNYIYNYNZ%Z%Y=Z%Z%Z%Z%YGZ'1GZ'Z'Z%Z%1GYG1GYGZ'YGZ%1GYGYG1GYGYGYGYNYNZ%YGYGYIYGYGYGYIYG1EYGYIYIYI1DY>Y>Y>Y>Y>YIYIYIYIY>1CY>Y>Y>1CY>Y>Y>1CYIYIYI1CYIYIYZ1CYIYZ1CYZ1C1DYSYP1D1EYIYIYP1EYIYIYIYIYI1EYIYIYI1EYZYZ1EYPYZYP1EYPYPYPYP1EYPX1X1X1Y>Y>1DYPYPX1YPYPYPYP1C1DYP1DYP1EX1X11EX11EYIYIYIYP1EYI1FYIYIYI1FX1X11FX1X11FX1X1X11FX1WRVR1FVRVRX1X1X11FX1X1X)X)X11EX)X)WKWK1EWKW%W%VR1EW%WKW%W%X)X)X)WJX)WKWKWKWJWJ1BWJWKWJWKWJWKW%W%W%W%1@W%W%WJWJWJW@W@W@1?W@WJWJ1?WJW@1?W@W6W@W@1?W6VBVBVB1?VBVB1?1@VB1@UCUCVBVBUCUCVBVBUC1?VBVB1?UCU$U$TSTYU$U$TYTYUCTGUC1=TY1=TYTY1=1>TNTN1>TNTNTNTN1>TNTN1>TZ1?1@TZTZULTZ1?UL1@1ATZTZTNTNTZ1@TZTZ1@V@TZV@V@V@TZTZ1?UPUUUPUU1?UUUPUU1?UUUUTDTDTDV7YBYBY81>1>Y8YK1?YBYB1?YKYK1?YK1@1@1A1BY0YK1BYKYK1B1CY0Y01C1DY0Y0Y)Y)1D1E1E1F1GY.1G1H1I1J1JY0YK1KY0Y01KY0Y0Y.1K1L1L1MYKYK1MY.1N1O1O1PZ)Z)YK1P1Q1R1RZ)1SZ)1S1T1U1VY.Y.1V1WY.1WY.1XY.Y.Y.1XY.1X1Y1Z1Z2#2$YMY.YMY.Y.2#YMYMYMYMYMY.YM1ZY.2#Y.2#2$Z)Z)2$2%Z)Z)2%2&2'Z$2'Y.Z$2(Z)Z)Z)2(Z)Z)2(2)YO2)YOYOZ)2)2*2+2+YOYOYOY.Y.Y.2+2+2,2-2.Z$2.Z$Z$2.Z$Z$Z$2.2/Z$Z$2/20YOYO202122232324YAYA2425Z(Z(YAYAZ(Z(Z'Z'2425YMZ'YMYMYMYMYM24YMYM242525Z'YMYMZ'Z'2526YMYM2627YM2728Y/2829Y/Y/Z'Z'Y/Y/2829Y/Y/29Z'Y/Y/Z$29Z$Z$Z$292:2;2;Y/2<2=Y22=Y2Y22=2>Y2Y2YA2>YAYA2>2?Z(Z(2?2@Z(Z(Z(Z(2@2AY2Y2Y22AZ(Z(Z(2AZ(2A2B2CY/Y/2C2DY/2D2E2F2F2GY2Y22G2HY2Y2Y2Y12HY1Y2Y22H2IY2Y22I2J2JY-2KY-Y22KY12LY1Y1Y-2LZ'2LZ'Z'2LYGYGYG2LY?Z'2MYGYG2MY?YGYGY?Y?Z'Z'2LY?2LY?Y?Y?YGYGY?YGY?Y?2KY?Y?Y?2K2LY?Y?Y?2LY?Y?Y1Y1Y?2KY4Y4Y4Y4Y12KY?Y?2K2L2LY?Y42MY4Y4Y42MY42MY?Y?2MY?2N2OY?Y?2OY1YGYGYG2OYGYGY?Y?2N2OY?Y?YIY?Y?Y?YIYIY?Y?Y?2MY?Y?2M2NY?Y?2NY?Y?Y?Y?Y?Y?2NY?Y?2NY?YIYIY?2NYIYIY?YIY?2MY?YIYIYIYIYSYIYI2LZ&2L2MZ&Z&YS2MYSYS2MYSYSYSYSYSZ&2MYSYSZ&Z&Y?2LY?Y?2LYIYIYIY?2L2M2N2NZ&Z&Z&YI2NYIYIZ&Z&Z&YI2MYIYIYI2MYSYSYSYSYS2M2NYSYS2NYSZ&WM2NWMYPYPYSYSYPYPYP2M2M2NYIY+Y+WMY+Y+Y+VXY+Y+WM2LWMWMX1X1VVVV2KX1VVX1VXVX2K2LVU2LVUVUVXVX2LVUW%W%VRVRX+X+2KX+2K2LX*X*2LW)W)W)W)W)X*W)2K2LWXWXW)W)2LWXWX2LWXWX2LX/X/X/WXWXWXX.WXWXWXX.2JX.X.X.X(WUX(X(2ITY2JTYTY2JTYTYTYTYTY2JTNTZTNTZ2I2JTN2K2KTZU3U3TZTZ2K2LTZ2LUUUU2LV@UUUUTNTNTNU32K2L2MU3TN2MTN2NTNU3TN2NU3U3U8U3TN2MTNTN2MU52NTNU3UUU3UUU32MU32NU3UUUUUU2M2NUUUUV@V@V@2N2NV@V@V@V@UUUUUUV@V@V@UUV@2LUUUUV@V@UUUUV@V@UUUU2JUUUUUU2JUUUUUUUUUPUUUPYD2IY@Y@Y@2IY@Y@2I2JY@Y@YDYD2JYDYKYK2JYKYD2JYDYDYKYKYDYDY@2IY@2JY@2JY@YDY@2JY@YDYKYKYDYDYKYKYD2IYKYK2I2JYKYK2J2K2KYO2L2MYK2MYKYKYOYO2MYO2MYOYKXTYKYKYK2M2MYOYKYOYKYOYKXT2LYOYOYOZ(2LZ(Z(YRYR2LYRYRYRZ(2LZ(2LZ(Z(2L2M2N2O2O2P2Q2RY1Y1Y-Y-Y-2QY-Y-YLYLYL2QYL2QYY2RYL2RYYYYYYYYYY2RY-Y-2RY-2R2SYUYU2S2TYYY,2TY,Y,Y,2TY1Y1Y12T2U2VYVY1Y1YVYVY12UYVYV2U2VYVYVYUYVYUYVYVYVYVY,YVYV2TYVY1Y12TY1Y1Y12TY12TYVYVYVYV2TYVYV2T2UYVYV2UY;2VY;Y,Y,Y,Y;Y,2UY,Y,Y,Y;Y;Y;Y;Y;Y,Y,YIYIYI2SX%X%Y;X%YIYIX%X%Y;2QY;2RY;2RY;Y;2R2S2TX&2TX&X&X&Y;X&Y;X&YIYIX%YIX%X%2RX%YIYI2RYIYI2RYIW#X2W#X2W#X2X22QX2W#W#X2W#W#W#2PW#2P2QX&X&2Q2RX&X&2RX&X&X&X&W#X&2RW#W#2RW#WVWVVWVWWVWV2Q2RVWVWX&X&VWVW2QVWVWVW2QVW2QWV2RWVVW2RVWVWWVWVVWWVVW2QVWVWWVX$WV2Q2Q2RVW2SWVWV2SWVVRVR2SVRWS2SWSVRVRVRVR2SVRVR2SX$X$W'W'W'2RVRW'W'VRVRW'W'W'W'2Q2RVRW'W'W'W'2QW'W'2Q2R2SX$X$X$2S2T2T2U2VW/X$2V2W2X2X2Y2Z3#3#3$W'3%3%3&W'W'W/3&WV3'WV3'WVW/W/W/3'W/3'3(3)3*3*3+3,3-3-3.W'W'3.3/W'W'VRVRW'W'3.WXWPWPWXWX3.WPWX3.3/WPWX3/WPWPWPWPWP3/3/3031WWWXWXWX31WXWXWX31WX31WPWP31X.WPX.WPWPWP313132WWWWUCUCUC32UCTYUCV&UC31UC3232V&V&V&UC32XRV?3233V?V?V?33V?V?V?33V?U2V?U2V?V?TYTY32TY32TYV&V&TYTYV&TYV&TYV&31V&TYV&TYV&V&U230V&V&U2U2V&TY3/U23/30TPTP30TNTNTNTN30TNTNUUUU3031TNUUTNUUTNTNTN3030UUUUUUUUUU30UU30UU31UU31UUTNUUTNUUUUUU30YDYDYDYDYDS<3030YD31S<S<31S<S<S<31S<S<S<S2S<31S2S231S231S2S2S2S231S232S2S2S232S232T)T)T)T(32T(Y;Y;3233Y,33Y,Y,33Y;Y,XX33Y;Y,Y;W033WI34Y;Y;W0W0Y;Y;3334Y;34353636W+W+W+W0W036WI36373839W&W&393:3:3;3<W23<W+3=W+3=3>VSVSW+W+VSVSS;3=S;3>3>3?W93@Y;Y;3@3AY;Y;Y;W+Y;3@W+W+W+W+W+3@W+3@VYVY3@Y;W+W+3@3AVYVY3AVYVYVY3A3BVYVYWTVYWTWTX&X&3AX&3AX&VY3BX&X&3BX&3BX&X&X&VY3B3C3D3DX&3EX&3EX&VY3FVYVYVY3F3FX&3G3H3HVWX&X&VWVWVW3HVWVW3HVW3HVWX&VWX&X&X&W:VWVWW:W:3F3GW:W:W:3GW:W:W:W:X&3GW/3GW:W:3GW:W:W:W:W:W:3GW:W:3G3HW:W<3HW<W:W<W<W<W:3GW:W:W:3G3H3I3IW<W<W<W<3IW<3J3JW?3KW?W<3KW<W<W<3K3L3MW<3MW<3N3NW?W?W?W?W?3NW?WWWWWW3NWWY'X(Y'V?U2V?V?TOTOUQUQV#3KV#V#UQUJUQ3KTO3KTOUQ3KUQUQUQUJ3KUJUJUJTNUJ3KTNTNUJ3KUQUQ3KUQ3K3LUJUJUNUQUN3L3LTNUJUJTN3LXPTNT(S;T(3L3LVSWTVSS;S;S;3L3LWTWTWTWC3LWCWCWCWCWT3LWTWTWT3LWT3LWTWTVZWQ3LWQWQWQWTWQWQWQW.W.X&X&WHX&X&3IW.3JW.W.W.WH3I3JWHWHWHX&3JX&3JXZWHWH3JW:3K3LX&3LX&X&W<W<W<W?W<W<W<3KW<W?W?W?3JW?W?W?W?W?3JW=3JW=W?W?W?W=W?W?3I3JW?W?W=3JW=W=W=W=3JW=W?W?3JW?X'X'W?W?W?W?W?3IW,W,3I3J3JW?W,W,3J3K3LW,3L3MW?W,X'X'W?W?W?W?W?X0W,3KW,W,3KW?W,W?W,W,3KW?W,W?W,W,X0WXWXWX3IWXX0X0WXWXW$W$WXWXWX3HWXWX3HWXWXWX3HWXWXX#X#X#X#Y&X#X(UKUKT@3FUKUKUNUNUN3EUNUNUM3EUM3FUMUM3FTJTJ3FTJTCV*3FV*V:T-T-T-3FV8T.3FT.XHSCXH3FT$T$3FS?S;S;SJSJ3EWTVQVQWTWTVQVQ3DX0W,X0X03DW$W$W$W$X0W$X-X-3C3DW$3DW$W$W$3DW$W$W$W$X-W$W3W3X-W33B3CWXWXUN3CUNU-U&V=U&V=V=V=V=UFT<T<3AT<3ATUTKTKTFTFTF3A3AV(TKTKS?S?3AS6S?3A3B3CS?S?S?3CS>S>XHSDSDSDSDSXS/T%S/S/T%3@S0S03@S0S0S0T%T#T%T%T#T#SMSMT#SMSMSMSOT%SO3=SOT&SOT&T#SMSMSMSM3;SMSBSMSBSMSB3:SBSBSBSMSBSMSB39SZSZSZSZSZ39SZ39SZSZSZS3S3S1S1S3S3S1S1S3S3SASASASA36SWW?W?W?W*35W$W$W$W$W$WNWNW$WNW$WNX0W$X0W$TKTKTF3232S/S/S/S/S/S/S0S/S/S/S0S030S031SOSOSO31S031S0S0313233SOT&T&T&33T&33T&XGSMSMXTSSSBSBSSSBS531S5S5S5S531S531SQSQSQSQSQSQ3131SI32SISQSQ32SISISYSYSY3132SISYWAW$WAWAWAWAW731W731W7W7WA31W732WBWBWOWBWB31WBWBW(WBW(31WBWBWFWFU.U.UBU.U.U.U.UBU(U(3.U(U(U(U(3.S9S9S93.S93.XTSPSPSL3.SL3.SLSLSL3.SLSPSP3.SLSPSPS9S93.SLSQSISQ3.SQ3.3/SKSQSQSQ3/SKSKSK3/S:S:3/S:SQS@SQS@3.S@SKSKSK3.3/3030SYSYSYS@30S@S@30SYS@SYSYSY30SY30S@S@S@30WFWFWFUG30V)V)V)V)V)30V330V3V3V-V-T?30V-V-30UET?30T?T?30UET?UET?UET?T?V-U(3/V-3/U(V-V-V-V-3/V-V-V-V-UE3.V-UEUESP3.SPSQSQSQ3.SQSR3.SRSR3.SQ3/30S@S@SR30SRS8S8S8SRSRSR3/S8S8S83/ST3/ST30S830STSTW7WFW7WFUBUBUB3/UBV1V1V1V1UAV1V1V1V1V1UAUAUA3,T7UAUAT7T73+TITITITITITI3+TTTT3+V3TIV33+V3TI3+TIV3V3T?T?T?SPSPT*T*SF3)SESFSESFSESFSFSFSG3(S8S83(STSF3(SFSFSFSF3(SFT73(T7T7T7T=T73(T13(T1T1T:3(T:T2T1T1T4T1T1T23'3(T2T2T23(T=T=3(T=3(3)T=T=T=3)T=TIT=3)T=T2T23)3*V33*T2T2T2T2T2V3V3T2V33)V3SE3)3*SGSESGSGSGSESESE3)SGSGSG3)3)SUSUSUSGSGSUSUSGSG3(SV3(XFXFXFXF3(XFXFT5T8T5T5T73'T73(T5T53(3)3)3*T93+T9T2T9T2T2T2T23*T2T2T7T7T2T23)T0T2T0T7T0T23(T0T0T7T0T7T0T23'3(URUR3(URUR3(UR3)URT23)T23*T2T23*T2T23*T2UR3*URURURV3V3V33*V3V3URURURV3URURV3V33(V33(URT0T0URUR3(URURURT0T03'SUSGSGXEX=XAX=X=3&X=XFXF3&XDXDX=XD3&XDXFXF3&XDXFXFXDXDXF3%XD3&V1T7V1T7V1T7V1T7T7T7V1T7T7T0T73#3#XDX=XDTRTRTRT1T62ZT6T62ZT6T6T6T62ZT6T6Y9Y92Z3#Y9Y93#Y93#Y9Y9Y9YJYJ3#YIYJYJ3#3$YJYWYWYWY9Y9YIYIYIY>Y>Y>2Y2ZX1X)2Z3#X)X)3#X1X)X)Y63#3$YBY6Y63$YBYBYB3$YBYBY63$Y6Y63$Y6Y6Y)3$Y)Y)3$Y.3%Y.Y)Y)Y)3%3%Y.3&Y.YJ3&YWYWYJYJ3&YJY5Y5Y.Y.Y5Y5Y.3%Y.3%Y.Y.3%Y.Y.Y.Y5Y5Y.Y.Y53$Y5Y53$YWYWYWY.Z'Y.Z'Y.3#3$3%3%Z'Y.Y.Z'Z'3%Z'YNYN3%3&YNZ%Z%Z%YNYN3%YNYXYX3%3&YX3&YXYI3&YIYIYIZ'Z%Z'Z'Z'YGZ'YGZ'YGZ'Z'Z%Z%YGYGYGZ%YGYGYG2YYGYG2Y2ZYIYIY>YIY>Y>Y>Y>YPYPYPYP2XYP2XYIYZYZYIYIYZYZYI2WYIYIYZYPYZ2WYPYP2WYPYI2WYIYI2WYPYIYIYPYP2WYIYIYIYPYPYIYIYI2VYZYPYPYPYP2UYPYPYP2U2VX1Y>Y>YPYPYP2UYPYI2UYPYPYPYPYP2UX12UX1YPYPX1X12UX1YPYIYIYIYP2TX1X12TX1X1X1YIYIYI2T2TX12UX12UYIX12VX1X12VX1WLWLVRWLX1X12U2VX1X)X)X)WKWKWKW%W%W%VRW%WKWJWKWKWJWJW%WJ2QW@W@W@WJWJW%WJ2PW@W6W6W@W62PW6VB2PVBUC2P2QUCUC2QVBUCUCUCUC2QUC2QVBUCUCVBVBUCUC2PTGTGTGTNTN2PTYUY2PUYUYTNTNUYTNVD2OTNTNTNTZTN2OTZTZULTZTN2NTNTNUL2NTNTN2NULTNULTNTNTN2NULUL2NTNV@V@TZ2NV@V@2NV@UPUP2NUPUUUP2NUPUUUPUU2NY8YKY8YKY8Y8Y82MY<Y<YKYKYB2LYBYKY0Y02LY02LY0YK2MY02MY0Y02MY)2N2OY0Y02O2P2P2QYK2RY)Y)2R2S2S2TY0Y02T2UY0Y0Y)Y)2U2VY)2VY)2W2W2X2YY.2Y2ZY)3#3#Y.3$Y.3$Y.Y.Y.Y)Y)3$3%3%Y.3&Y.3&3'3(3)Y.Y.3)Y.Y0Y03)3*Y0Y0YKYK3)Y0YK3*Y0YC3*3+Y.Y.YCY.3*3+YKYK3+3,YKYKY.Y.3,Y.3,3-YKYK3-YKYKYKYKYKYK3-YKYKZ)YKYKZ)Z)3,YK3,YK3-3-YK3.YKZ)Z)3.Z)YKZ)YK3.YK3.YK3/3/YO30YOYKYK3031YOYO31YO3132YKYK32Y.333434Z'35Z'35Z'36Z'Y.Y.3637Y.Y.Y.37Y.3738YM3839YMYMY.Y.Y.YMY.38YMYM38YMY.YM38YMYMYMYK38YK3939Y.3:Y.3:3;3<3=3=3>3?Z)3?3@Z)Z)3@3AZ)Z)3AY.3B3CY.Y.Z$Y.3BZ$Z)Z)Y.Y.Y.Z$Z$Z$Z$3A3AYO3BYOZ)Z)YO3BZ)YO3BYO3BYOYOYOZ)Z)3B3C3CYOYOYO3C3DYOYOZ)YO3DYO3D3EY.3FY.Y.Y.3FY.Y.Z$Z$Z$Z$Z$YOZ$Z$YOYOY.3CZ$Z$Y.3C3DZ$YMYMZ$Z$YMZ$Z$Z$YOZ$YOYOZ$Z$YOYOZ$Z$YOYOZ$Z$3?3@YOYAYO3@YAYA3@YAZ$Z$3@Z$Z$Z$Z$YAYO3?3@3A3AYA3B3CYMZ'YMYMZ'Z'3BZ'YMYMZ$YMYMYM3AYMYMYM3A3BZ'Z'YMYM3A3BYMYM3BZ'3C3DYMYM3D3EYMYM3EY/YMYMY/Y/YM3DY/Y/Z'Z'Y/Y/3CZ'Y/Y/Z'Z'Y/Y/Z'Z'Y/Y/Z'Z'Y/Y/Z$3@Z$Z$3@3AZ$Y2Z$Z$Z$3A3AY23BY23BY/Y/Y/3BY/3C3DY/Y/3DY/Y23DY2Y23D3EY2Y23E3FY2Y23FZ$YAYA3F3GYA3H3HY23IY2YAYAYAZ(3HZ(Z(Z(Z(Z(YRZ(Z(Z(YRYRY2Y23FY2Z(Z(YRZ(Y2Z(Z(Z(Z(Z(3D3EZ(Z(Z(3EY/Y/3EY23EY2Y2Y2Y/Y/Y/3E3EY2Y2Y23EY2Y2Y2Y/Y/Y2Y2Y/Y/Y2Y2Y/Y/3C3D3D3E3F3GY23G3HY1Y2Y2Y23HY23HY23I3IY2Y-Y-Y23I3J3KZ(Y-Z(Y-Z(Y-Z(3JY2Y23JY13JY1Y1Y1Y1Y1Y-3JZ'YGZ'3JYGYG3JYGZ'Y?Z'Y?Y?Y?Z'Y?YG3HY?Y?Z'Z'Z'3HZ'Z'Z'Y?Y?Y?Y23GY?Y?Y13GY?Y?3GY?Y?Y?Y1Y1Y?Y?3FY?3FY4Y1Y13FY?Y4Y4Y?Y?Y43F3FY?3GY?Y?Y?3GY?Y43GY4Y4Y43GY43HY4Y43HY43HY?Y1Y13H3I3JY13JY1Y1Y1YGY?Y?Y?3IYGY?Y?YGY?Y?Y?Y?YIY?Y?YIYIY?Y?3FYI3GY?YIYIYI3GY?Y?Y?3GY?Y?YTYTYIY?Y?Y?Y?YIY?3EYI3EZ&Z&YIYI3EYIYSYSZ&YS3D3EYSYS3EYSYSYS3EZ&Z&Z&Y?Y?Y?YI3D3EYIYIYIYI3EYIY?Y?Y?3E3EYIYIYIYI3EZ&Z&YIZ&YIYIZ&Z&YIYIYI3CYSYSZ&YSZ&YSYSYSYSZ&YSYS3AYSZ&Z&WMWM3@X1X1X1Z&Z&Y+Y+3?3@Y+Y+WM3@WMWMX1X13@X1VXVXVXVUVX3?VUVUVX3?VUVU3?VUVUVU3?X+3@X+W6W63@X*W6W63@X*W6W)W)W)3?3@WXWX3@WXWXWXW)W)W)WXWXX/WX3?X/X/3?X/WXWXWX3?UCTYUC3?UC3?UCTYTGTGTYTYTY3>TYTNTZTZTZ3>TZTZTZ3>3>U3U4U3TZTZ3>3?TZTZTZ3?TZV@3?V@TZTZ3?3@TZ3@3AUUTN3ATNU33A3BU3U33BU3U3U33BU3TNU33BU33CU33CU83DU8TNU6TNTNU8U8TN3CTN3CTNTNUUUU3CUU3CUUUUUUU>U>U>3C3C3D3E3FV@UU3FUU3FV@3GV@3G3H3I3JV@V@3J3K3KUUUUUUYD3K3LY@YDYDY@3LYDYD3LY@YDYDY@Y@Y@3KY@3L3LYK3MYDYDYKYDYDY@YDY@YDY@YDY@YDYDYDY@YDYDYD3IYD3I3JYDYD3JYK3KYDYKYK3KYD3K3LYDYDYKYDYDYD3K3LYKYKYKYOYKYKYOYO3KYOYKYKYK3KYOYO3KYO3KYO3LYOYKYKYK3LYKYOYKYK3K3LYOYOZ(YRZ(Z(Z(YRZ(3KYRYR3KYRZ(3KZ(Z(YRYR3K3LYRYLYRYLZ(3KZ(Z(3KYLZ(YLZ(3KYR3L3LY-3MY-YR3MYRYRY-Y-YRY-Y-3LY-3MYLYL3MYYY-Y-3MY-Y-Y-3M3N3NYY3OYYYY3OYYYYY-Y-3OYUY-3OYUYU3OYUYUYUYUYUYYYUYUYU3N3OYUYUY,Y,Y1Y13NY1YV3NYVYV3NY1YVYVYVYVY-Y-Y1Y1YV3MY1Y13MY13M3N3OYVYVYVY,Y,Y1Y1Y13NY1Y13NY1YV3NYVYVYVY1YVYVY1Y1YV3MY1Y13MY1YVYVYV3MY,3MY,3NY,3NY,Y,YIYIYIX%X%X23MX2Y;X2X2X2X2X2Y;3LX2X23L3MX2X23MX2Y;Y;Y;3MX&X&Y;X&X%X%X%W#W#YIW#3KYIYIYIW#X2X23JW#3JW#X&X&3JW#X&X&W#W#3JW#X2X2W#X23IW#X2X&W#X&X&X&W#W#3HW#W#W#3HW#WVWVVW3HWVWV3HWVVWVWX&X&VWVW3GVWWVWV3GWVVWWVVW3G3GWVVWWVVW3GVWVWWV3GWV3HWVWVVW3HWVWV3HWVVW3HVWVW3HWVVWVWVRVRWS3H3HVRVRVRVRVR3H3I3IX$3JX$VRVR3J3KW'W'3K3LW'W'3LW'3L3MW'W'VRVR3M3N3NX$X$X$VRX$X$X$3M3NW/W/X$X$3N3O3O3PX$X$3P3QW/W/X$W/3QW/X$X$X$3QW/3QW/W/3QW/W/W/X$X$3Q3RX$3RX$X$W/3R3S3T3TX$X$3UW/3UW'W'3UW/W'W'W'W'W/W/W/3T3U3V3V3WW'3XW/W/3XW/WVW/3XW/3XW/WVWVW/W/3XW/3XX$X$X$3X3YX$X$X$X$3YX$X$X$X$3Y3YW'X$3ZW'W'3Z4#4#X$4$W'4$4%W'W'W'4%W'W'4%4&W'W'VRVR4&4'VRVR4'4(WXWXWX4(WXWXWXWP4'4(4)WPWX4)WXWP4)WPWPWPWP4)WWWWWPWPWP4)4)4*WWWW4*WWWWWWWX4*WXWXWXWP4*WP4*WXWPWPWXWX4*X.WPWPWP4*WW4*WWWW4*WWWWWW4*V&UCV&UCV&UC4*4*4+UCV&V&V&UCV&UCUCV?V?UCUC4)4*UCUCV?V?4)4*V?V?4*4+4,V&4,TYTYTYV&TYV&TY4+TYV&TY4+U2U2U24+U2U2U2TP4+TPTP4+TY4,TY4,TNTNTNTN4,TNTNTN4,TNU?4,UUU?UUTN4,TNUUTNUU4,UUUUUU4,UUUUUU4,4-TNUU4-UU4-UUTNUUYDYD4-YDYDYDS<S<YDYDYD4,YD4,S<S<S<S<S<4,S<S<S<4,4,4-S<4.S2S24.S24.S2S<S2S2T)S2S2S2T)S2T)S2S2S2T)S2T)T)T)T)T(T)T(4)Y;Y;Y;Y;Y;4)Y;Y,4)Y,Y,4)XXY,XXY;Y;Y;4)W0W04)W04)4*WIWIY;Y;W+W+Y;Y;4)Y;Y;Y;Y;4)W+4)W+W+Y;W+W+W+W+W+4(W+4(WIWIWIW&4(W&W&4(4)W&W&W&W&W&4)W&W&4)W+W9W&W9W9W&4(W9W9W9W9W94(W9W94(4)W94)W94*W&4*4+W+4+W+W9W+4+4,VS4-W+W+4-W+W9W94-4.4.W9W9W9W9W9W9W24-W2W2VSW9VSW94-Y;Y;W+W+4,Y;W+W+Y;Y;Y;4,W+4,W+W+W+VY4,VYY;Y;4,Y;Y;Y;W+4,Y;Y;VYVY4+VYVYVYY;Y;VY4+Y;Y;4+VYX&X&4+X&VYX&VY4+X&X&VYVYX&X&VYX&4)X&VYX&4)X&X&X&VY4)VY4*4*X&4+X&X&X&VYX&4*X&VYVYX&X&VY4*VYX&VYVYVYX&VYVYVYX&VYX&VY4'4(VY4(X&4)X&X&VWX&X&VWVW4(4)VWVW4)4*4*4+X&VWVWVWVWW:VWVWW:W:4)WV4*4+X&W:X&X&4*W/4+4,4,W:W:W:W:W:4,W<W:W:W<W<W:4+W<W<W<W<W:W<W:W:W:4*4*4+W:W:4+4,4-W<W:W<W<W<4,W<W<W<W<4,W<W<W<4,W<W<W?W?4,W?W?W?W<W?4+W?4,W<W?W?4,W?W<W<W<4,W?W?4,W?W<W<W<4,W<4,W<W?W<W?W?W?W<W?W?W?WWWWWWX(TNTN4)TNUJUJUQUJTOTOTO4(TO4(TO4)UJTNUJ4)UJ4)UJUJTNTN4)TNUQUQ4)UN4)4*UJUJTNTNUJ4*UNUQUNUQTNTN4)UJTN4)TNTNS;S;T(S;W9W9S;4(S;4(S;WT4(WTWTWT4(4)WCVY4)WTWTWTWTVZ4)VZ4)VZWTVZVZWQWQWQW.WHW.4(W.4(W.W.W.4(W.WH4(WHWHWH4(W.W.W.4(W.4)WHW:W:4)W<X&W<X&X&W<W<4(W<4(W<X&W<W<W<W<4(W<W?4(W?W?W?W?4(W?4(W?W?W?4(W?W?4(W=W?W=4(WXW=W=W=W=4(W?W?4(W?W,W?4(W?W?W?4(W?W?W,W,W?W,W,W?W,W,W?W?4&W,4&4'W,W,W,W,4'W,W?4'W?W?4'W,W?W,W?W?W,W,W?W?W,W,4%4&4'4(X0WXX04(WXWX4(4)WXWX4)WXWXWX4)4*UKUK4*UNUQUQ4*UNUMTJ4*TJ4*TJTJTJUMTJTJTJTJTJTC4)V:VAV:4)4)4*4+4,V8V8V8T.SC4+SCT$T$T$S?4+WTWT4+WTW,W,W,X04*X-W$W$X-X-W$4*X-X-4*W$X-X-4*4+W$X-4+X-WX4+4,WX4,W44-4.4.U-UNU-T<T<TK4.TUTUTKTU4-TKTFTKV(V(TKTKS6S6S64,S?S?4,S6S6S6S?S?S6S?S?S?S?S?S7S74)4*S0S0S/S04*S0SOT&SOT&SB4)SBSBSMSBSMSB4(SZSZSZSBSZ4(SZSB4(SZSB4(SWSWSWX0W$X0W$TFTFTF4'S/S/SXS/S0SO4&SO4&SO4'SOSOT&SOT&S0SOS0S0SOSO4%4&SO4&4'4(S0SOS0S0T&T&T&4'T&4'T&T&S5S5S54'S5S5S54'SHSHSQSHSQ4&SQSISISI4&SI4&SISQSISQSQSQSISISISI4%4%SY4&SYWAWAW7W7WAWAW7WAWAWA4$4%4%4&W7W74&W(WBWBW(WB4&W(U(U(T/4&U(U(V-U(S9S9SPSPS9S9S9SPSPSLSPSLSL3ZSLSL3ZSL4#4$SLSLSPSP4#4$4%SL4%SI4&SISISISI4&SQ4&4'SKSQ4'SQ4(SK4(SKSK4(S:SQS:SISI4(SKSKSKSK4(4(S:S:4)S@4)S@S@SISYSISYSYSYS@4(SYSY4(SY4(SYS@SYSYS@S@S@WOWF4'WFUGV)V)V)V)4&V)TTV3T/V3V3V-V-4%4&V-V-4&4'4'4(T?T?T?4(T?T?V-U(V-V-U(U(U(4'V-V-UE4'V-V-4'V-SPSQSPSQ4&SQSRSQ4&SQSRSRSQSQSRSQSRSRSR4%SQSQSRSQS@S@SR4$SR4$SRSRS8S84$S84$S8ST4%ST4%STSTS8S84%S8UB4%V1V14%T3T3T7UAUAUA4%TITI4%TITTTTTT4%TITIV3V3TI4$TIV34$SRSFSFSGSFSGSGS84#STS8SF4#SFSFSFSF4#SG4#T3T7T7T24#T2T2T:T:T1T:T:T2T:T2T13YT1T13YT2T1T2T2T2T23YT=T=T23YT23YT2T23YT=T=T=3YTIT=TI3Y3ZT=4#4#V3V3V34#V3V3V3T=4#T2T24#V3V3V3SESE4#SGSESESE4#SESGSGSGSGSG3Z4#SG4#SG4$SGSVSVSVX>X>X>XF3Z4#XFXFT5T54#T54#4$T7T74$T5T74%T5T54%T5T94%T9T9T2T24%T2T9T2T9T24$4%T0T04%T2T0T0T24%T0T04%V34&URT2URT2URV3V34%4&T2UR4&UR4&URURURT2T2T24&T24&T2T24&T2T04'T2T2T2URURUR4&URV3V34&4'V3V34'V3T2T2T0T04&URT0UR4&SUSGSUX?X?XFX?XFXF4%XFX=XDX=XDXD4$XDXDXFXF4$4%4%XDXDXDT74%T7T7X=XDX=XD4$4%T6T64%4&T6T6T64&T6T6YW4&YWYW4&4'YW4(Y9Y94(Y94(4)Y9Y9YJYIYIYIYJYJYIYIYJYJYIYIX14&X1X14&X1X)X)X1X14&4'X1X1X)X)X1X1X)4&Y64&YBYBY64&YBYBY64&YBYBYBYB4&YBY64&Y6Y6YBYB4&YBY)4&Y)Y)Y.Y.Y)Y.Y)Y.Y)Y.4$Y)Y.Y.Y)Y.4$Y.4$Y.Y.Y.YJYWYWYWYJYJ4#4$Y5Y5Y54$Y.4$Y.Y.4$Y.Y.Y.YWYWY54$Y5YWY5Y5Y.Z'Y.Z'Y.Y.Y.3Z3ZZ'4#Z'4#Z'Y.Y.Z'Z'4#Z'4#4$Z%Z%YNYNZ%Z%YNYNZ%Z%YN3ZYNYN3ZYX4#YXYXYIYXYXYIYI3ZYIYGYIYGYGY>Y>YIYIY>Y>YIYIY>YPY>Y>YIYIYIYZYZYZYIYZYZYPYZYZYPYP3SYPYIY>YIYIY>Y>YIYIYPYIYIYIYIYIYIYPYZYPYPYPYPX13NX1YP3NYPX1YPYPYP3NYPYP3N3OYPYP3O3P3PX1YPYPX1X13PX13PX1X1X1YI3PYIYIYI3PYI3QYIYI3QX13QX1X1X13Q3RYIYI3RYIX1X13RX1WRWRX13RX1X13R3SX)X)3S3TW@W@W@W@W@3T3TW6W6W6VBVBVB3TVBVB3TVBVBVBVB3TVBVB3TVBVBUCVBUCVBVB3S3TUCTGTGTGTYTNTYTYUY3RUYUYVDVD3R3SULUL3SULULULTNTNTZTZULUL3QUL3RTNTN3RTNTNULUL3RTNV@V@TZTZV@V@3QTZUPUP3Q3RUUUUUU3RUP3RUUUUY8Y8Y8Y<YBYBYBYKYKY0YK3PYK3PYKYKYKY0YKYKY0Y)Y0Y0Y)Y)3NY)Y0Y)Y0Y03MY0Y0Y0Y03M3N3O3O3PYK3QY03QYKYKY0Y03Q3RYK3RYKYK3RY)Y0Y03R3SY0Y0Y)Y)3S3T3TY)Y0Y03TY)Y03UY)Y)3U3V3V3WY0Y03W3XY0Y0Y)Y)Y)3X3X3YY)3ZY)Y)3Z4#Y)Y)4#Y.Y.Y.4#Y.Y)4#Y)Y)Y)4#Y)Y)4#4$4%Y.4%Y.Y.Y.4%Y.Y.Y.Y)4%4&4'Y)Y)4'4(Y)4(Y)4)4)4*4+4,4,Y.4-Y.Y04-4.4/4/Y.Y)404041Y0Y0Y)41Y0Y0Y.Y.41Y.YK41YKYK4142YKYK4243YKY0Y0Y0YKYKY0YCY042YCYC42YCY042434444YC4546YCYC46YC46Y.47Y.Y.Y.4748YK48YKYK4849YKYK49Y.YKYKYKYKYKZ)Z)Z)Z)48YKYKYK48YK48YKYK48494:4;4;YKYKYKZ)Z)4;4<Z)Z)YKYKYK4;YOYOYKYOYK4;4;YOYOYOYOYO4;YOYK4;4<YOYKYOYOYO4;YOYOYOY.Y.YKYKY.Y.YK4:Y.Y.4:Y.YK4:4;4<4<Y.Y.Y.4<Z'4=Z'Y.4=Y.4>Y.4>4?Z'Y.4?Y.Y.Y.Y.YMYMY.YM4>YMY.Y.Y.4>4>4?YMYM4?YMYMYM4?Y.4@Y.Y.4@4A4BY.Y.Y.YMYMYMY.Y.Y.YMYMYM4?4@4AY.4AY.Y.Y.YKY.4AY.4AY.4BY.4BY.4C4DY.Y.4DY.4D4EZ)Z)4E4FZ)Z)Y.Y.Y.4FY.Y.4FY.4FZ)Z)Z)Z)4FZ)4G4G4HZ)4IY.Y.4IZ)Y.Y.4IZ)Y.Y.4IY.Z)4IZ)Z)4IZ$4JZ$Z)4JZ)4KZ$Z$4KYOZ)Z)Z)YO4JYOYOYO4J4KYOZ)Z)4K4LYO4L4MYOYOZ)4MZ)Z)4MYOYOYO4MZ)YOYOYOZ)YOYOYOYO4LYO4L4MYOYOY.4MY.4N4N4OZ$Z$Z$Z$4OZ$Y.Z$Z$Z$4NZ$Y.Y.Y.Y.4N4OY.Y.Y.4OZ$Z$YOYAZ$Z$YA4NYO4NYO4OYAYA4OYAZ$Z$4OZ$YO4OYOYOYOYOYOZ(YOYOZ(4N4NYA4O4PYO4PYAYA4PYAYAYAZ'Z'YMYMYMYM4OYMYMYM4O4PYMYM4PYMZ'Z'4P4QZ'Z'YM4QZ'Z'4Q4RYM4RYMYM4RZ'4S4TYMYMYM4T4TYM4U4VYMYMY/Y/YMY/4UY/Z'Z'Y/Y/Z$4TZ$Z$4T4U4V4W4WZ$Y2Y2Z$4W4XY2Z$Y2Y2Y2Z$Y2Y2Y24VY/Z$Y/4VY/Z$4WZ$4WZ$4X4X4YY2Y2Y/Y/Y24Y4Y4ZY2Y2Y/4ZY2Y24Z5#Y2Y25#5$Y2Y25$5%Y2Y2Z$Z$Z$5%Z$YA5%YAYAY2YAYAYAYAYAZ(Y2Y25#Y25#Y2Z(Z(YA5#Z(Z(Y2Y25#Y2Z(5#Z(YR5#Z(YRYRZ(Z(YR5#Y2Y25#Y2Y/Y/5#Y/Y/Y2Y2Y2Y/Y/4ZY24Z5#Y2Y2Y2Y/Y2Y2Y/Y/Y2Y2Y/4YY/4Z4ZY?Y?Y?4Z5#5$Y2Y?Y?5$Y?Y2Y15$Y1Y25$Y2Y1Y2Y2Y2Y-Y2Y2Y25#5#Y-Y-Y-Y2Y25#Y2Y2Y25#Y2Y-Y1Y-5#Y1Y15#Y1Z(Z(Z(Y-Y24ZY2Y2Y2Y1Y1Y1Y-Y14YY1Z'YGZ'Z'YGYGZ'4XYGYG4X4YZ'Z'Z'Y?Y2Y?4XY1Y14XY1Y14XY?Y1Y14X4YY4Y4Y4Y4Y14YY44YY44ZY4Y?Y4Y4Y4Y?Y4Y?Y4Y?Y4Y4Y4Y?4W4XY44XY4Y4Y44XY44YY44YY4Y4Y4Y4Y44YY14YY1Y1Y?Y?Y?4YY?Y?4YY1Y14YY1Y1Y?4YY1Y1YGYGY?Y?YIYI4XYIY?4XY?Y?4X4YY?Y?Y?YTYTYT4XYIY?YIYIYIZ&Z&YIYI4WYIYIYIYSYSYIYIYSYSYIYIYSYI4TZ&Z&Z&Y?Y?YIYIY?YIYIYI4RYI4S4TY?Y?Y?4TY?YI4TYIYIYI4TYIYIYIYSYSYSYS4SYSYPX1X1X1Z&Z&Y+Y+4QY+Y+Y+X14QWMWMX1X1X14QVXVXVU4QVXVXVUVUVXVX4PVUX+X+4PX+4PX+X+X+X*4PX*X*4PX*X*X*WX4PWXWX4P4QWXWXW)W)4Q4RWXX/WX4RX/X/4RX/WXX.X.X.UCTY4QTY4QTYUCTYTNTNTY4QTZTZ4QTZTZTZTZ4QTN4QTNTNTZTZ4QTZTZTZ4QTZTZ4Q4RV@4R4SV@V@TZTZTZ4STZTZ4S4T4TV@TZV@TZTZ4TUU4TU44UU9U44UU9U94UU3U3U34UU3U3U3TNU3TNU3TNU3TNU3TNU3TNU3TNU8TN4R4RU8U8TNTNU7TN4RTN4RTNTNUUUU4RUU4RUUUUUUU>U>U>UUU>4QU>U>UUUU4QUUU>U>UUUUU>UUUUUUV@UUV@4O4OV@4PV@4PV@4QV@V@4QV@V@UUUU4QUUV@V@UUUU4PUUUUUUV@V@V@4PV@V@4PUU4PUUUUUUYDYD4PY@4PY@Y@Y@YDYDY@Y@YDYDY@Y@YDYD4NYD4NYDYDYDYDYK4NYK4N4OYDYDYDYD4OYDY*4OY*Y*4OYKYDYDYKYK4O4P4PYKYDYDYDYKYDYDYKYK4O4PYKYK4P4QYK4QYKYKYOYOYKYKYO4PYKYKYK4PYKYKYOYOYKYKYKYO4OYO4OYOYKYOYKYKYKYOYO4NYO4O4OYO4PYOYRYRZ(YRYRYRZ(YR4NYRZ(YRZ(YRZ(Z(YRYR4MYRZ(4MZ(Z(Z(YRZ(4MZ(Y-YRYRYRYRYR4LY-Y-YRY-4KY-Y-Y-YR4KYRY-Y-Y-Y-YVY-YVY-Y-YLYLYLYYYLY-Y-Y-YYY-YYYYY-Y-YYY-YLYYYLYYYLYYYLYYYYYU4C4DY-Y-YU4DY-YUYUYUYUY-YUYUYUYUY,Y,YUYUY,Y,4@Y14A4BYV4BYVY14BY1Y1Y1Y1Y1YV4BY1Y14BY1Y1Y1Y14BY1Y14BYVY14BYVYVY1Y1Y14BY1Y14BY1YV4BYVYVY1Y1YVYVY1Y1YVYVYVY;Y;Y;4?Y;4@Y;Y,Y;Y;Y;Y,4?Y,4@X2X2Y;X2Y;4?Y;Y;4?Y;Y;Y;Y;X2Y;Y;X2X24>X2Y;X&4>4?W#YIW#W#W#W#4>W#W#W#4>4?4?W#X&X&W#W#4?4@X2W#4@W#W#W#X&X&W#W#4?W#4?WVVWVWWVWVVWVWVWVW4>VW4>WV4?WVWVWVVWWV4>WVVWWVVWWVVW4>WVWVWVX$WV4=WVWVWVWVVWVWWVWVVW4<VW4<VW4=WVWV4=WVVRVR4=4>WSVRVRVRVR4=VR4>4>4?X$X$VRVRVR4?4?X$X$X$VRVRW'W'VRVRW'W'W'W'W'4=W'W'4=4>W'W'X$4>W'4>W'W'VRVR4>4?VRX$VRX$4>X$X$X$4>X$X$X$X$X$X$4>X$X$4>X$4>4?W/W/4?4@W/W/X$X$4@4AX$4AW/W/4A4BW/W/4B4CW/W/X$W/W/W/X$X$X$W/X$4AW/W/4AW/W/W/X$W/W/W/X$X$W/X$4?4@X$X$W/4@4A4BW/X$4B4CX$X$4CX$4CX$X$X$X$X$4C4DW/W/4D4EW/W/W'W'X$X$4D4EW'4EW'W'4EW'W'W'4EX$4FW'4FW'4GW'4G4H4I4JW/W/WVWVWVW/WVW/4H4IWVWVW/W/W/4IW'4IX$X$X$4IX$X$W'4I4J4KX$X$4KX$X$4K4LW'W'W'W'4L4L4MX$X$W'W'4M4NW'W'4N4OX$X$X$4O4OX$W'W'X$4O4PW'4P4QW'W'4Q4RW'4SX$4S4TW'4TW'W'W'W'4TW'W'4TW'W'W'W'4TW'W'4TW'W'W'WXWX4T4UWXWXWX4UWXWP4UWPWX4UWPWPWX4UWXWPWXWX4UWPWPWPWW4UWP4UWWWWWP4U4V4WWPWPWWWWWPWW4V4WWXX.WX4WWX4WWPWPWXWX4WWPWXWXWXX.WPWP4VWWWP4VWWWWWP4V4WWWUCV&UCV&V&V&4VV&UC4VUCUC4VV&V&V&4V4WV?V?4WV?V?V?UCUCV?4WUCUC4W4XUC4XV?V&4XV&V&V&4XV&U2U24X4Y4Z5#V&TYV&TY4Z5#U2U25#5$U2U25$5%TP5&TYTY5&TY5&TYTPTP5&TNTYTNUUUUTNUUTNTNU?U?U?UUU?U?TN5#UUUUTNUUUUUUTNUU4ZUUTNUUTNTNUUUU4YUUTNTNTN4YTN4YTNTN4YYDY@YDYDYD4YYDS=S=4YS=S<S<4YS<4Y4ZS<S<S<S2S<4ZS2S24ZS2S<S2S<S<S2S24YS24YS2S<S2Y;Y;Y,Y,Y;Y;Y,Y,Y,Y;Y,Y,4VY,Y,Y,Y;Y;Y;Y,W0W04U4VWI4VWIWIW0W0WIWIY;Y;4UW+Y;4UW+W+Y;Y;W+Y;4TW+W+W+W04TWIWI4T4UW&W&4U4VW&W&4V4WW&W+W&W&W&4WW&W&4WW+W&4WW&W9W9W9W9W24V4WW2W2W9W9W9VSW9W24VW2W9W2W9W9W&W+W&W+W&W&4T4UW94UW9W9W9W+VSVSW+W+VS4TVS4TVSVS4T4UVSVSXX4UW1W14UW94VW9W14VS;W9W9W24VW24VVS4WVSY;Y;Y;W+Y;Y;W+4VW+W+W+4VW+4VVYVYY;Y;4VY;Y;4VVYVYW+VYW+VYVY4UVYVY4UVYVYVY4UX&4VX&X&X&VYX&VYX&VYX&VYVY4T4UVYVYVY4UVY4UVYVYVYX&4UX&4UX&VYX&VYVYVY4U4U4VVYVY4V4WVY4XVYVY4XVYX&X&4XX&VYX&VY4XVWVWX&4XVWVW4XX&VWVWX&4XVWVW4XVWX&4XX&X&4XVWVWVWWVWVW:WVW:4WW:W:4WW:W:W:W/W/4WW/W:4WW:W:4WW/4XW:W:W:4XW:4XW<4YW<4YW<4ZW<W:W<W:W<W:4YW:W:4YW<W:W<W:W:W:4YW:W:W:4YW:4Y4Z5#5#W<5$W<W<W?W<5$W<5$W<W<W<W?5$W?W<W?W<W?W<W?W<W<4ZW?W<W?W<4ZW<5#W?W?5#W?W<W<5#5$5$W?W<W?TNTN5$5%TOTOUQTOUQUQ5$UQ5$UQTOUQ5$TN5%TN5%TN5&5'TNTNUJTNUN5&UNUN5&TNUJ5'TNTN5'TNUJ5'UJ5(TNTN5(UJTN5(TNUUW9VS5(VSS;S;S;WT5'WTWTWTVY5'WCVY5'X&VYVYWC5'WTWTWTWTWTVZWTVZWTVZW.WHW.WHW.WHW.5$W.5$W.5%5%WH5&WHWHWH5&W.5&W.W.W.W.W.W.WHX&W<X&W<W<W<5$W<5$W<X&X&W<W<W<W?W<W<W<W?W?W?W?4ZW?4ZW?W=W?W=W?4ZW=W=4ZW=WXWXW=4Z4Z5#W?W?W?W?W,W?W?W?W?W,W,W,W?W,W?W?W,W?W?W?W,W,W?W,W,W,W,W,W?W?W?4TW?W?4TW,W?W,W,W,W,4T4TW?4UW?W,4UW,W,4UW?4VW?WXWX4V4WWXWXWX4WWXWX4W4XWXWX4XWXWXWX4XX#4XWXX#WXT@T@T@4X4X4YUNUNUMTJUMTJUMTJUMTJ4WTJTCTCVAVAV:V:T-T-T-4VT-T-4VUHUHUDUDUD4UV6V6V6SCT$4UT$T$T$S?S?WTWTWTVQX0X04SX0X-4SW$4TX-4T4UW$W$4UW$4VX-X-4VX-W$4VW$W$WX4VWXWX4V4W4X4Y4YW4W4W4W4W4WXWXW4W4WXWXUNUNUNU-T<T<TKTKTF4UTF4VS6S64VS6S?S6S6S6T%T%S0S0T%T%S0S0S/S/S/S0SB4RSBSB4RSZ4SSZSB4SSBSB4S4TSBSBSASASASWTFTK4STKS0SOS0SOS0SOS0SOS0SOS0S04PSOS04QSOSO4QSO4QT&SOT&SO4QSOSO4QT&T&T&T&4QT&4RT&4RT&4S4S4TSLSLS5S54T4USQ4USQSISISI4USISQ4USQSQSI4USISYSISISISY4TSYSYSYWAWA4T4UWAWA4U4V4VWYWYWYWYWY4V4WWBW(WBWBW(4VWBWB4VU(4WU(SLS94WS9SPSPSLSLSLSLSPSLSLSLSLSPS94TS94U4U4VSLSLS9SLSLSLSQSI4U4V4VSISQSISISISKSISQSQ4USKSQ4USQSKSQSK4USK4USKSQSQSKSKSKS:SQ4TSQS:SISISI4TSKS@SKS@4S4TS:S:S:4TS:S:4TS@S@S@SYSYS@4TSYSY4TSYS@S@4TSYWOWFWFWFV)4SV)TTT?V-V-V-V-V-4RV-T?V-T?4RV-UEUEUEV-4QT?T?4QT?T?T?4QUET?T?U(V-V-V-V-V-UEUEV-V-UEUE4NSQSRSRSQSRSRSRSR4MSRSRS@S@SR4M4MSRSRSRS8S84MS84MS8STS8S8S8ST4MST4MSTST4MS84N4OUBV1V1V14NUAT3T3UA4NTITITITI4NTITTTT4NTTTITITI4N4NSRSFSRS8S8S84NSFSFSF4N4NSGSGSGT3T3T7T3T2T=T2T2T14LT1T14LT2T1T2T2T2T24LT2T=T24LT24LT2T24LT=4MT=4MTIT=TIT=T=T=4MV3V34MV34MV3T2T2T24MT2V3T2T24M4NT=T=4N4OT24OV3V3SESESESGSESESE4NSG4NSUSU4NSUSUSUSGSG4NSU4NSUSUSUX>4NXFXF4NXFXFXFT5T5T7T5T74MT7T7T5T54MT7T5T5T74M4M4NT7T7T5T54NT7T2T2T9T2T2T24M4NT24NT2T04N4OT04PT2T2T0T04OT0T0T0T2T24OV34OURURURURV3UR4OV3V34OV3T2T2T24O4OURT2URT24OT2T2T24OT24PT2T24PT2T2T2T04PURUR4PURV3V3V34PV3V34PV34PURURURURURT04PSGSUSG4PXFXF4P4QXD4QXDXDXFXF4Q4RXFXF4RXDXD4RXDXD4RT0T7T74R4ST6T6T1T1T6T6T14RT6T64RT1T6T6T14RT6T6YWY9YW4RY9Y9YWYWY9Y94QY9YW4QYWYW4QY9YWYWYWYWYWY9YW4PY9Y9X1X1X14PX1X14P4QX)4QX)X)4QX)X)X)4Q4RX)X)Y6Y64R4S4S4T4UYB4U4VYBYBYBYB4V4W4WY6Y6Y6YBYB4W4XY.Y.4XY.Y)Y)Y.Y.4WY.4XY.4XY.4YY.YJYJ4Y4ZYJYJ4ZYJY5Y5Y.Y.Y54YY.Y.4YY.Y.Y.YWYWY54YY.Y.Y.Z'Y.Z'Y.Z'4WZ'Z'Z'Y.Z'Y.4WY.4WY.Z'YNYNZ%Z%YNYNZ%4VYX4VYNYNYXYX4VYX4VYNYNYN4V4W4XYI4X4YYZYPYPX1X1X1YP4XYPX1YPYPYP4XYPYP4X4YYPYP4YYPYPYP4Y4Z4ZX15#X1X1X1YPYPX1X14ZX1YPYP4ZX14Z5#YIYIYIYIYI5#YI5#YIX1YIYIYI5#5#X1X1X1YI5#X1X1YIYIX1YIYIYIX14ZX1X1WR4ZX1X1X1X)4Y4ZX)X)4ZX)X)X)WJWJW@4Z4ZWJW@W@W64ZW6W6W@W@W@W6VBVBVB4YVBVB4YVBVBVBVB4YVBVB4Y4ZVBVBVB4ZVBVB4ZVB4ZTNUY5#5#5$VDTN5$TNTNTN5$UL5%5&ULUL5&UL5&5'TNTNTNULTN5'5'TNTNTN5'5(TZTZUPUPUP5(UPUP5(UPUUUPUUUPUPUP5'UPY0Y0YK5'YK5'YKYKY0Y)Y05'Y)Y)Y0Y0Y0Y05&5'5'5(YKYK5(YKYKYKY0Y05(5)Y0Y05)Y05)5*YK5+Y0Y0Y05+5+5,YKYK5,Y05-Y05-Y0YKYKY)Y)5-Y)Y)Y)5-5.5.5/Y0Y0Y)Y)5/50Y)Y05051Y)Y)Y0Y)Y)Y)Y)Y0Y0Y)Y0Y05.Y0Y0Y0Y0Y)Y05.Y05.Y0Y0Y)Y)5.Y0Y)5.Y0Y05.Y)5/50Y)Y)Y.Y.Y)5/Y)Y)Y.Y.Y)Y.Y)5.Y)Y)Y)5.Y.Y.5.5/Y.Y.Y)Y)Y.Y.Y.Y.5.Y.Y)Y.Y)Y)Y.5-Y)5.Y)Y)Y)5.Y)5.5/Y.Y)Y.Y.Y.Y.Y.5.Y.5.Y.Y.Y.Y)5.Y)Y)5.5/Y.Y.5/Y.Y.Y.5/Y0Y0Y0Y)5/Y050Y)Y)Y)50Y)50Y)51Y)51Y)Y)Y.Y.51Y.Y)Y)Y)51Y.Y.51Y.5152Y.Y.52Y.53Y.53Y)54Y)Y054555656Y)Y)Y)56Y)57585859Y)5:5:5;Y05<Y)Y)5<Y)5<5=Y)Y.Y.Y.Y0Y.Y0Y0YKYKY0Y0YK5;Y0Y05;Y0Y05;YKYKYKY0YKY0Y0YCY05:YCYC5:YCY0Y0Y05:YK5:YKYK5:5;YKYK5;YCYCYCYCYC5;5<YCYCYC5<YCYC5<YKYCYC5<5=5=Y.YCY.YK5=YK5>Y.Y.5>Y.5>Y.YKYK5>5?5@YK5@5AYKYKY.Y.5A5BZ)Z)YKYKYK5AZ)Z)Z)5AYKYK5A5B5CZ)5C5DYKYK5DZ)Z)5EZ)YK5E5F5F5GYKYKZ)Z)YKYKZ)Z)YKYKYKYKYOYOYKYOYK5DZ)Z)YOYOYOYO5CYOYKYK5C5DYKYOYKYK5CYOYOYOY.5CYKYKY.Y.5CY.YK5C5D5EYKYK5EY.5EY.Y.Y.5EY.Y.Y.Y.Z'5EZ'5EZ'5FZ'Y.Z'5FZ'5FZ'Y.Y.Y.5FY.5GY.Y.Y.Z'5FZ'5GZ'5GYMYMYMY.Y.Y.5GY.Y.YMYMY.Y.YMYMY.YMYMYMY.Y.5DY.YMY.YMYMY.5C5DZ'Y.5DY.5E5EZ'Z'Z'YKYKYK5EYK5E5FY.YK5FYK5G5G5H5IY.YKYKYK5IYK5IYKYKYKY.5IY.5IY.YKY.5IY.YK5JY.Y.5JY.Y.Y.Y.5J5JZ)Z)Z)5J5KZ)Z)5K5LZ)Z)Z)5LZ)Z)Y.Y.Y.5LY.Y.5LY.5L5MZ)Z)Z)Y.Z)Z)5LZ)Z)Z)Y.Y.5LY.Y.Y.5LY.Z)Y.Z)Z)Y.Z)Z)Z)5J5KZ)Z)Y.Y.Z)Y.Y.Y.Z)5JY.Y.Z$Z$5IZ$5JZ$Z)Z$Z)5J5JZ$5KZ#Z$Z$Z$YOZ)Z)Z)YOZ)Z)YOYOZ)Z)YOZ)Z)Z)Z)YOZ)Z)Z)5F5FZ)5G5HZ)YO5HYOZ)Z)Z)5H5HYO5IYOYO5IYOYOZ)5IYOYOZ)Z)Z)5IZ)YO5IYOY.Y.Y.5I5IZ$Z$Z$Y.Y.Z$Z$5HZ$Z$Z$Y.Z$Y.5HY.5HY.Z$Y.Y.Y.5HY.Y.5HZ$Y.Y.Y.Z$YAZ$YAYAYOYOYOYA5EYA5F5GYAYA5GYAZ$Z$YAYAYOYOYO5FYAYAZ(5F5FYAYAYA5F5GYOYOYAYA5G5HYOYO5HYO5HYA5I5JYMYMZ$YMYMYMYMZ$YMYMZ$5HYMYM5HYMZ'Z'YMYMZ'YMYMYMZ'Z'YM5FZ'Z'5F5GZ'Z'5GZ'YM5GYMYM5GZ'YM5HYM5HYMYMZ'Z'5HZ'YMYMYMY/YMYMYM5G5GY/Y/Y/5GY/Y/Y/YMY/Y/Y/YM5FZ$Z$Z$Z$Z$5FZ$Z$5FY2Z$Y2Z$Z$Y2Y2Z$Z$Z$Z$5DZ$Z$Z$5DZ$Z$5DY2Y25DYMZ$YMZ$5DZ$5E5E5FZ$5GZ$5GZ$5HZ$5HZ$Y25HY/Y2Y2Y/Y/Y2Y2Y/Y/Y25GY25GY2Y2Y/Y/Y2Y2Y/Y/Y2Y2Y/Y/Y25EY/Y/5E5FY/Y/5F5GY/5GY2Y25GY/Y2Y25G5HY2Y2Z$5HYAYAZ$5H5I5JY2Y25JY25JY2YAYAYAYAYA5JY2Y25JY2Z(Z(5J5KZ(Z(5KZ(5KZ(YR5LY2Y25LY2Y/Y/5L5MY25MY2Y2Y/Y2Y2Y25LY2Y2Y2Y/Y/Y/5LY/Y?Y?Y?Y/Y?5KY?Y/Y/Y/5KY?Y?5K5L5L5MY2Y2Y?Y?Y2Y?Y2Y1Y1Y1Y2Y1Y1Y1Y2Y2Y25JY25JY-Y-Y2Y25JY2Y2Y2Y25JY-Y1Y-Y-Y1Y15I5JY25JY2Y1Y-Y-Y-Y15IYGZ'5JY?5JY?Y?5JY?Y?Y?Y2Y1Y1Y1Y?Y?Y15IY?Y?5IY1Y?Y?Y4Y4Y?Y?5HY?5HY4Y1Y4Y?Y?Y4Y4Y45GY4Y4Y4Y?Y4Y4Y?Y?Y4Y?5EY?5FY?Y?Y?Y45FY45FY45GY45GY4Y?Y4Y4Y?Y?5FY?5GY?Y?5GY?Y15GY?Y1Y15GY1Y1Y1Y?5GY1Y1YIYIY?5G5GYIY?YIYIYIY?Y?YIYIY?Y?YIYI5E5FYIYIZ&Z&YSZ&Z&Z&YIYIY?5DY?5D5E5FYIYI5FYIY?YIYIYIY?YI5EYIYIYIYI5EYSYSZ&Z&Z&Z&5DY+X1X1WMWMX1X1VVVVVX5BVUVU5BVUVUVUVRX+VR5B5B5CX+X+5CW6X*X*W65C5D5EW)W)WXWXW)W)WX5DW)W)5DW)WXW)WXWXW)W)WXWXWX5BWXWX5B5CWXWXUCUCUC5C5C5DUCUC5DTNTNTNTZTZ5D5ETZTZ5E5FTN5FTN5GTZTZ5G5HTZTZ5H5ITZTZ5I5JTZ5JTZ5KTZTZ5KV@TZV@V@V@TZTZTZ5JTZTZ5J5KTZTZ5K5LTZ5LTZ5MTZTZ5MUUU4U45M5N5NU9U9U9U4U4U95N5NU35OU35O5PU3U3TNU85PU8TNU8U8U8TNU7TNU7TN5NTNTNU3UU5NUU5NUUU3UUU>UUU>5N5NUUU>U>5NUU5OUUTZTZTZ5OTZ5O5PV@5PV@5QV@5QV@V@V@5QUUV@V@5QUUV@5RV@UUUUUUV@V@V@5QV@UU5QUUUU5QUUUU5Q5RY@Y@YD5R5SY@Y@Y@Y@5S5SYDYDYDYDYDYD5SYD5SYDYD5SYKYDYDY@YD5SYDY*5SY*Y*YKYKY*Y*YK5R5S5TYKYK5TYKYD5TYDYDYKYK5T5UYKYKYDYDYKYK5T5UYKYK5UYKYKYOYKYOYOYO5TYOYKYK5T5UYKYO5UYO5UYOYKYOYOYOYO5UYO5UYOYOYOYO5U5V5V5WYOYO5W5XZ(5Y5YYRZ(5Z5ZYRZ(Z(5ZYLZ(6#YRYRYR6#YRYRYRY-YRY-YRY-YY5YYY5Z5ZYUYUYUY-Y-YUYUY1Y15YY1Y-5YY-Y-5Y5ZY-Y-YVYV5ZY1YVY1Y1Y1YVY1YVYVY1Y15X5YY1Y15Y5Z5ZYVYVYV5ZYVYVYVY1Y1Y15ZY1Y1YV5Z5ZYVYVYV5ZY;6#Y;Y,6#Y,6$Y,Y;Y,Y;6#Y;Y,Y;X2X2Y;Y;X2X2Y;Y;X2X2Y;X2Y;Y;5X5YX&X&5YX&W#W#5YW#W#W#X&X&5XW#X&X&X&5XX&X&W#W#X&X&W#W#5W5XX2X25XW#W#W#5X5YWVWVVWVWX&VWX&X&5WWVVWVWVWVWVWWV5VWV5WWVVWWVVWVWWVWV5VW/5VWVVW5WWVWV5WWVVW5WVWVW5WWVVWVWWS5WWSWSVRVRWS5WVRVRVR5WX$5WX$X$5W5X5YX$5Y5ZX$X$VRX$X$X$5Y5ZX$X$W'W'W'5ZW'W'5Z6#6#X$X$X$6#W'X$W'VRVR6#6$W'6$W'W'VRVRW'W'6#6$X$X$VRVRX$X$X$X$X$6#X$X$6#W/W/6#W/W/X$X$W/W/X$X$W/W/X$X$W/W/X$5XX$5Y5YW/W/W/X$X$X$5YX$X$5YX$X$X$W/5YX$5Y5Z6#6#W/6$W/X$X$X$6$X$X$W/W/W'W'X$6#W'W'6#X$W/W/W/6#W/6#W/X$6#6$X$X$W/X$W/W/X$X$6#6$X$X$6$X$6$X$X$X$X$X$X$6$X$X$X$6$W/6$W'W'6$6%W'W'W/6%W/W/6%6&6'W'W'W/W'6'W/6'6(6)X$X$6)X$6)W'W'W'6)W'6*W'6*W'X$W'X$X$W'6*W'W'6*W'W'6*W'W'X$W'W'W'WV6)WVWV6)W/WVWVW/6)W:W:W'6)W'X$6)W'X$W'W'W'6)6*X$6*X$X$6*6+X$X$X$X$6+X$X$X$X$W'X$X$6*6+W'W'6+6,X$6,X$X$W'W'6,W'W'6,X$X$6,W'X$X$W'W'6,6-W'W'X$X$X$X$X$W'X$X$W'6+X$X$6+6,X$6,6-6.6.6/W'W'6/X$W'W'6/X$W'6060X$61W'W'61W'W'X$X$W'W'60W'W'W'6061W'W'W'61W'W'6162W'W'VRVR6263VRW'63W'WX63WXWP63WXWPWPWX6364WP64WPWPWP64WP65WPWXWPWXWPWX64WPWP64WPWW6565WW66WWWPWPWP66WP66WWWW66WWWWWWWP66676868WWWWWWWXX.WXX.WXWXWX6767WPWPWPWP67WPWPWPWP67WPWPWP67WWWW67WWWW67V&68V&UC68UC6969V&V&V&UC69V?V?696:V?V?6:6;V?V?UC6;V?V?6;6<V?V?6<6=V?V?UCUC6=6>UCV&6>V&6>V&6?6@TYTYV&V&TYTY6?TYV&6?TYTY6?TYTYTYV&V&U26?V&V&6?6@V&V&U26@V&V&6@U2TYTY6@6ATYTY6ATY6A6BTPTP6BTYTP6CTP6CTPTPTYTNTYTNTNUUTNUUTNUUTNUUUUUUUU6@TNTNTN6@TNUUTNUUY@6?Y@6@YDYDY7Y7S=S=6?S=S<6?S<S<S<S<S<6?S<S=6?S<S<6?S<S<S2S26?S2S<S2S<S<S<S2S<S2Y;Y,Y,Y,W0W06<6=W0W06=W06=W0WIWI6=6>W+W+Y;Y;Y;6>Y;Y;6>Y;6>W0WI6?W+W+W&W&6>W+W&W&6>W+W&W&W+W+W&W&W&W+W&6=6=W+6>W+W&W&6>W+W&W+W+W+W&W96=W9W9W9W2W2W9W9W2W96;W9W9W9W&W&W&W9W&W+W9W+696:W96;W+W+6;6<VS6<VSVSW+W+VSVSW+W+VSW+XXW9XXW169W9W1W169W9W9W969W9W1W9696:W2W2W9VS6:VS6:VSVSVSY;Y;W+6:W+VYW+6:W+6:VYVYY;Y;6:W+Y;Y;6:VYVY6:VYVY6:Y;VYVYX&X&VYX&VYX&VYX&VY68VYX&68X&X&X&VYVYVY68VY68VYVY68X&X&X&68X&VYX&VY68VY69X&X&69X&X&X&696:VY6:VYVYX&X&6:X&6:6;VYVYVYVYWC6;6;X&VY6<X&X&6<X&VWVWX&X&VWVWX&X&VW6:X&6;VWVW6;VWX&6;X&X&6;VWVWVW6;6<W:6=WVWV6=W:W/W/W:6=6=6>W:6?W/W/6?W/6?6@W:W:6@W:6AW:6AW<6B6CW:6CW:W:W:W:W:6CW:W<W<W<W:6BW:W:6B6CW:6DW:W:W:W<6CW:W<W<6CW<W<W<W:W:W:6CW<W<6CW<W<W<6CW<W:W<W:W<W<W?W<W<W<6AW<W<W<W<6A6B6BW?W<W?W<6BW<W<W<W<6B6C6CW?W?W?W<W<W<6CW<W<6CW?W<6CW<W?V#TNV#V#TNTN6BTNTOUQ6BUQUQUQ6BUQTNTN6BTN6BTNUJUJTN6BUJ6CUJ6CUJUJ6CTN6DTNUNUQUNUNTNTNUJ6C6CTNUJUJTNTNUJUJTNTN6B6CUJ6CUJUJ6CTNUJUJ6CTN6DUUW9VSW9VSS;WTS;WTVY6BVYVY6BX&VYVYWCWTWTWTW.WHW.W.W.W.W.6@W.6@W.W.W.WH6@WH6@6AW.W.6A6BW.W.WH6BW.W.W<W<X&6BX&6BX&X&W?W?W?6BW?6BW?W=W=W=W?W?W=W=6AW=W=6AW=W=W=W=W?W=W=W=W=W?W,W,W?W?W,W,W?W?W,W,W,6=W,6=W,6>W,W?6>W?W,6>W,W,6>W?W?W?W,W?W,W?WXWXWXX06<X0X0X0WXWX6<6=WXWX6=W4WXWXW4W4WXWXW4WXWX6;6<X#WXWXX#X#T@T@T@6;UN6;UNUN6;UNUNUN6;6<TCTCT-6<UH6=UHUH6=UHUDUHUDV6SCT$6<T$X06<6=W$X-X-6=6>W$6>W$X-X-X-6>W$6>6?6@W$X-X-W$6@W$6@W$W$6@X-6AX-W$W$W$6AWXWXWX6AWX6AWX6BWXWXWDWXWX6AWXWX6AWXWXWX6A6BW4W4TF6BTF6CTFTKTFTKS6S6S?S?SZSZSB6ASZSZ6ASZSBSZSBSZ6@SZSBSBSB6@SBSB6@SZ6ASZTFTFTF6AS0SOS06A6A6BS0S06BSO6CSO6CT&SOSOSOSOSO6CSOSO6CT&T&SMT&6C6CSM6DSM6DSM6ESMSMSM6ESMS5S5S56ES5S56ESLS5S56E6F6FSQ6GSQ6GSISISISISISQ6G6GSI6H6ISISISI6ISISYSYSYWAWAWA6HWA6H6I6J6JWA6K6LWAWA6LWYWAWY6LWYWYWYWYW7WYW7W7W76JW(6KW(U(U(T/U(T/6JT/T/SL6JSL6KS9S9S96KS9SLSLSLS9S96JSLS9S9SLSLSQSQSQ6I6ISISISISQ6ISQSQSQSKSKSKSQ6HSQSKSQSKSQ6HSQ6HSQSK6HS:6IS:6ISKSKSKS:SKS:S:SK6HSKS:S:6HS:S@6H6IS@S@S@SYS@6ISYSY6ISYS@6IS@S@V)TT6ITTV-V-V-6IT?V-T?6IV-V-V-6I6I6JT?T?6JUET?T?6JSQ6K6LSR6LSRSR6L6MSR6NSR6NSRSRS8S86NS8STS8S8S8S8S8S86MS86M6NSTS8S8S86N6NSTSTSTSTS8STST6M6NT3T3UA6NTITIT=TI6NTITTTT6NV3TIV3TIV3SRSR6M6NS86NS8S8STST6NSTSG6NSGSGT16NT1T16NT26OT2T26OT26P6PT=6Q6RT26RT2T2T=T=6R6ST26ST2T=6STIT=6TT=6TT=T=V3V36TV36T6U6VT2T26V6WV3T2T2T26W6WV36XV3T=6XT2T26XT=6YT=T26YV3V3SESGSESGSGSGSU6X6XSGSUSUSGSGSG6X6XSUSUSUX>6XXFXF6XXFXFXFT5T56X6YT76YT7T7T7T5T7T7T76XT76YT5T5T56Y6YT7T7T7T2T2T26YT2T26YT2T26YT0T06YT2T06ZT2T26ZT2T0T2T06ZT2T2T2T0T2T26Y6Z6Z7#URURUR7#URUR7#V37$7%7%UR7&URT27&T2URT2URT27&T2UR7&UR7&URT2URT2T27&T27&T0T0T07&UR7'URV37'URURV3V37'V3UR7'URURURURT0URSG7&SG7'XFXFXD7'7'XF7(7)7)7*XDXDXFXFXD7*XFXF7*XFXFXF7*XFXD7*XDXD7*7+T7T7T1T1T6T6T1T1T6T6T1T1T6T6T1T1T6T6T1T1T6T67&YWYWYWY9Y97&Y9Y9Y9YW7&Y9Y97&Y9YWY9YWY9X1X1X1X)7$7%X)X)X1X1X)X)7$7%X)X)7%X)X)X)X1X17%7&X1X1X17&Y6Y6YB7&7&YB7'YBY6Y6Y67'Y67'YBYB7'YBYBYBY6Y67'YBY6Y6YBYBYBYBY6Y6YBYB7%YB7%7&Y6Y6Y67&Y6Y67&Y6Y6Y6Y)Y.Y)Y)Y)Y)Y)7%Y)7%Y)Y.Y)Y.Y)Y.Y)Y.Y.Y.YJ7#YWYW7#YWYWYWYJYJYWYJY5Y56ZY.Y.6ZY.Y.Y5YWY5Y5Y.Y.6YZ'Y.6Y6ZZ'6ZZ'Y.7#7#YNZ%Z%YXYXYNYNYNYX6ZYXYN6ZYNYNYX6ZYXYX6ZYI7#YIYX7#YXYI7#7$YZYZYPYP7$YPYP7$7%X1YP7%YPYI7%7&YIYI7&7'YIYI7'YPYPYPX17'X1X1YPYPX1X1YPYPYP7&7&X1X1X1YPX17&X1YPX1X1X1X1YIYIYIYIX1YIYIYI7#YI7$YI7$YIX1YIYIYIX1YI7#X1X1YIYIX17#X1YIX1YIX1X1WRX1X1X1X16YX1X16YX)X1X)X)X)WJW@W@W@WJWJ6W6XW@W@W6W@VBVBUCUCVBVBUCUCVBVBUCUCVBVBUCUCVBVBUCUCVBVBUCUCVBVBUCUC6PTNUY6Q6QTNTNTNVDVDVD6QVDVD6QTNVDVDTNTNULULTN6PTN6PTNTNULULTNULTN6O6PUL6PULTNTNULULTNTNULULTN6O6O6PTNTNV@6PTZTZV@V@TZTZUPUP6O6PUPUP6PUPUPUPUUUPY0Y06OY0YK6OYKYK6OY)Y0Y)Y0Y0Y06OY0Y06OYKY0Y0YKYKY0Y06N6O6OYKYKYK6O6PYKYK6P6QYKYKY0Y06QY0YK6QYKYKY0Y0YKY06PY0YKY0Y0Y0YKYKYK6OYKYK6O6PYKYKY0Y06PY0YK6PYK6QYKY0YKY0Y06PY06QY)Y)Y0Y0Y)6PY0Y0Y)Y)Y)6PY)6PY0Y0Y06P6QY06Q6RY0Y0Y)Y)Y0Y0Y)Y0Y0Y0Y)Y)Y0Y06OY)Y0Y)Y)Y)6OY)6OY0Y0Y0Y)Y)6OY0Y)Y)6OY)Y06OY06PY)Y)6PY)Y)Y)Y)6PY)Y.Y)Y)Y.Y)Y.6OY)Y)6O6PY)Y)6PY)Y.Y.Y)6PY.Y.Y)Y.Y)6OY)Y)Y)Y)Y)Y.Y)Y)Y.6NY)6NY.Y.Y.Y.6NY.6NY.6OY.Y)Y.Y)Y)Y)6NY.Y.6NY.Y.Y.Y.Y)Y.Y.Y0Y)Y0Y0Y)Y)6LY)Y06L6MY)Y)Y)Y)Y.Y)Y.Y)6LY)Y)6LY.Y)Y.Y)6L6LY.6MY.Y)Y)Y)6M6MY.Y.Y.Y)Y)Y)6M6MY.Y.Y.Y.Y.6MY)6M6NY.Y.Y0Y0Y0Y)Y0Y)6MY)Y06MY06NY0Y06N6O6O6PY)Y)6PY)Y)Y)Y)Y)6P6Q6QY.Y)6RY.Y.6RY.Y)6RY)6SY.Y.6SY.Y)6SY)6T6TY)Y06UY)Y)6UY)6UY)6V6W6WY)Y0Y0Y)6WY)Y.6W6XY.Y.YK6XYKYKY0Y06XY0Y06XYKYKY0YCY0Y0YCYC6WYCY0Y0Y06WY0Y0YKYK6V6WYKYK6W6XYK6Y6Y6ZY07#7#7$YKYK7$7%YKYKYCYC7%7&YCYC7&YKYCYCYC7&YCY.Y.Y.YC7%YCY.Y.Y.7%Y.YK7%YKYKY.Y.7%Y.YK7%YK7&Y.7&Y.7'YK7'YKYKYK7'YKYKYK7'YKYK7'Y.YKYK7'Y.7(7)7)7*YKYKYKYK7*7+7+7,YKYKYKZ)YKYKZ)Z)7+Z)YK7+YKZ)Z)Z)Z)7+Z)YKYKYK7*Z)7+Z)Z)Z)Z)7+Z)7+YKYK7+YKYKYKZ)Z)YKYK7*YKYKYKYKYOYKYKYOYO7)YOYKYKYO7)YKYKYOYOYOYKYOYOY.Y.Y.7'7'Y.YKYKYK7'YKY.YKYKYK7'7'Y.Y.Y.YKYK7'YKYKY.YKY.7&Y.Y.Y.Y.Z'7&Z'7&Z'Y.Z'Y.7&Y.Y.Y.7&Y.7'Y.Z'Y.Y.7&Z'7'Z'7'Z'Z'Z'Z'Z'7'Z'7'Z'Y.Y.Y.YMYMYMY.Y.Y.7&Y.Y.YM7&Y.7&Y.Z'Y.Y.Y.7&Y.Y.Y.7&7&Z'7'7(7(Z'7)Z'YKYKYK7)YKYKYKY.YKYK7(Y.YK7(7)Y.7)Y.7*Y.YK7*YKY.7*Y.Y.Y.YKY.Y.Y.7)Y.7*Y.7*Y.YKYKYKYKYK7*YK7*YKY.7*Y.YK7+7+Y.YK7,Y.Y.7,7-Y.Y.Y.7-YK7-Z)Z)Z)7-Z)7.Y.Y.7.7/Y.Y.Z)Z)7.Z)Z)Z)Y.7.Z)Z)Y.7.Z)Z)7.Y.Z)Z)Y.Y.Z)Z)7-7.Z)Z)Z)Z)Y.Y.Z)Z)7-Z)Y.Y.Z)Z)Y.Y.Z)7,Y.Y.7,Z)7,Z$Z)7-Z)7-Z)7.Z)Z)7.Z$Z$Z$7.Z$7.Z#Z#Z#7.Z#7/Z#7/YOZ)Z)Z)Z)7/Z)YOZ)7/70Z)Z)70Z)Z)YO70YOZ)Z)Z)YOZ)Z)7/YO7/YOYOYOYOZ)YO7/Z)YO7/YOZ)Z)YOYOZ)Z)7.7/Y.7/70Z$Y.70Z$Z$7071Z$Z$Y.71Y.7272Z$Z$Z$7273Y.Z$73Z$Z$Z$YOYA73YA73YAYOYOYA73YOYO7374YO75YO75YO76YAYAZ(76YO7677YA77YAYOYOYAYAYO77YO77YOYO77YAYO78YOYO787979YAYO7:YOYOYO7:7:YAYAYAYMYMZ$Z$YMYMZ$YMYMZ'YMYMZ'Z'77Z'Z'Z'7778Z'Z'7879797:YMYM7:YMYMYM7:Z'7;Z'7;Z'YM7<Z'Z'YM7<YMYMYM7<YM7<Y/Y/Y/7<Y/Y/YMYMZ$Z$Z$Z$Z$7;7;Y27<Y27<7=Y2Y2Z$Z$7=Z$Z$7=7>Y2YMYMZ$YMY/Y/7=Y/Z$Y/Z$Z$7<Y/Z$Z$Y/Y/7<Y/Z$7<Z$Y/Z$Y/Z$Z$Z$Z$Z$7;Z$7;Z$Y2Y/Y/Z$Y27:Y/Y2Y/Y/Y/Y27:Y27:Y2Y27:7;Y2Y27;7<Y2Y27<Y/Y2Y27<Y2Y2Y2Y/Y/7<Y/Y/Y/7<Y/Y/Y/Y/7<Y/7<7=Y2Z$Z$7=Z$YAYA7=YA7=7>YAYAZ$7>YAYAYAY27>Y27>Y2YAYAYAYAZ(7>7>Y27?7@Z(Z(Z(7@Z(Z(YR7@Z(Z(YRZ(Z(Z(Z(7?7?Z(YRZ(Y/Y/Y/7?Y/Y/Y/Y27>7?Y2Y2Y27?Y2Y27?7@Y2Y2Y/Y/Y/7@Y/7@Y?Y?Y/7@Y/7AY?Y?7A7BY?Y?7BY?Y/Y/Y2Y27A7BY2Y2Y2Y27B7CY27CY-Y-Y2Y27CY2Y2Y2Y27CY1Y1Y-Y-Y1Y17BY1Y27BY2Y1YGYGZ'Z'Z'7AZ'YGYG7AY?Y?YGYGY?Y?Y?Y?Y?7@Y?Y?7@7A7AY?Y4Y47AY4Y1Y4Y?Y?Y4Y4Y?Y?Y4Y?Y47?Y4Y?Y?Y?Y4Y?Y4Y?Y4Y?Y4Y?7=Y?7=Y?Y4Y?7=Y?Y17>Y17>Y1Y17>7?Y?Y1Y?Y?Y1Y17>Y1Y1Y1Y?Y?Y1Y1YIYI7=7>YIYIY?Y?Y?7=Y?Y?7=YIY?Y?YIYI7=YI7=YI7>YIYIYIY?Y?YIYI7=7>YIYIY?YIY?YI7=YIYIYIYI7=Z&Y+Y+Y+VX7<VUVU7<7=VUVUVRX+VRX+VRVR7<7=7=X+X+X+X*W6X*W6W6W6W67<W67<X*X*7<X*X*X*7<7=WXWXW)W)WXW)7<7=WXWX7=X/WXWXX/X/WX7=UCTYUC7=UCUCUCTYUC7<TYTYTY7<TYTYTZTZTNTNTZTZTNTNTZTZU3U3797:U3U3TNU37:U37:7;TNTN7;TZU3U3TZTZU3U37:7;U3U3TZTZU3U3TZTZ7:7;TZTZV@V@TZ7:TZ7;7;V@7<V@7<7=V@V@TZTZTZ7=TZTZ7=7>TZTZ7>7?TZTZ7?7@TZTZ7@7A7AV@7BV@7BV@V@V@TZTZUUUUTNU4TNU9U4U4U9U9TNU9TNU9U47>U9U9U4U37>U37>U3U9U3TNTNTN7>TNU37>U37>U87?U8U7U7TNU7U3UUU3UUU3UUU3UUUUUUU>7<U>7<U>U>V@7<V@7=V@7=V@7>TZTZTZ7>7>V@7?V@TZ7?TZ7@TZV@TZV@7?V@TZV@TZV@TZV@V@7>V@7?UUUU7?7@7@UU7AUUV@V@V@UU7@UUUUUUV@UUUUUUYD7?YDY@7?YDY@Y@YDYDYDY@YD7>Y@Y@Y@YD7>YDY@7>Y@YDYDYDYDYKYD7=YDYDYKYKYDYKY@YDYDYDYKYKY*Y*YKYKYK7:YKYKYDYDYKYD79YK79YKYKYKYDYKYDYKYKYKYDYDYKYKYDYDYKYKYDYKYKYK7576YKYK76YKYOYOYK76YK76YK77YKYKYHYKYOYO76YO76YOYKYOYOYOYO76YO76YOYOYOYO76YQ76YOYQYOYQYQ767777YOYOYO77YRZ(Z(YRYR77YR77YRZ(YRYRYRZ(77YRYRZ(77Z(YRZ(Z(Z(YLZ(7676YLZ(Z(YR76YRY-YYYYYY76YUYUYYYUYY7576YU76Y1Y-7777Y1Y-Y-Y1Y1Y-Y-Y1Y1Y-Y1YV7576Y17677YVYVY1Y1YVYVY1Y1Y17676YVYVYVY1Y1767777YVYVYVY1Y177YVYVY1YVYV76YVYVYVY;Y;76Y;Y,Y;Y,Y,Y,Y,Y,75Y,75Y,Y,Y,75Y,Y;Y;Y;Y;X&Y;74X&X&74X&X&X&W#W#X&74W#7475X&75W#X&W#X&75X&X&7576X&X&X2W#X2X2W#W#W#75W#W#7576VWWVVW76VWVWVW76VW76VWVW76WVWVW/WVWV76WVWVWVVWWVWVWV75767677VWVWWVWVVWWVWSVRWSWS75VRWS76VRVR76X$76X$X$X$VRVR7677VR77X$X$77X$X$X$VRVR7778VR78X$X$7879X$X$VRX$X$X$W'78W'X$7879X$X$79X$X$X$W'X$X$X$W'X$X$X$VRVRW'W'VRVR76VRW'VRW'W'VRVRVR7575X$76X$X$76W/W/76X$W/W/X$X$W/W/X$X$X$75X$75X$X$X$X$W/W/X$X$7475X$X$75W/X$X$W/W/X$X$X$74X$X$7475X$X$757676X$W/W/X$76X$77X$X$W/W/W'W'X$76W'W'76X$W/W/7677W/W/W/7777X$X$X$77X$X$X$W/77W/W/77X$W/W/X$X$W/X$X$X$76X$X$X$X$76X$X$W'W'W/W/W/75W/W/W'W'74W'W'W'7475W/W/7576W/W/76W/W/W/W/W/W'W'W'W'W'75W/W/W/W'W'W/W/7474W'75W'X$X$75X$W/W/W/W'X$X$W'W'73W'W'W'7374X$X$W'747576X$X$X$W'W'X$X$X$WV74WV75W/W/75WVW/W/7576W'X$W'X$X$75X$W'W'W'W'75W'W'X$W'X$74X$X$74X$X$X$X$W'X$X$X$X$7374X$X$74W'74W'W'W'W'W'X$X$W'W'73W'W'W'737474W'X$X$W'W'W'74W'W'747575W'X$767677X$X$X$X$W'X$X$X$7677X$7778W'X$X$X$787879W'W'797:W'W'X$X$X$7:X$7:7;W'7;X$W'W'X$X$W'X$X$X$W'W'X$X$797:7:W'W'W'W'7:W'W'X$7:7;W'X$7;X$7<7<W'7=W'VRVRW'W'VRVRW'W'VRVRW'7;W'7;W'W'7;VRW'W'VRW'W'W'WXWXWX7:WXWX7:WXWXWXWX7:WXWXWXWP79WPWPWPWPWP79WPWXWPWPWPWX78WPWPWPWPWW78WW78WWWWWPWPWP787879WWWWWPWPWP79WP797:WW7:WWWWWWWPWPWP7:WP7:WWWW7:7;WWWW7;WWWWWWWX7;WPWPWXWP7;7<WP7<WP7=WPWPWP7=WPWP7=WWWW7=WWWWUCV&UCV&UC7<UC7=UCUCUC7=UC7=UCUCUCV&V&V&UCUC7<7=UCUC7=V?UCUCV?V?UCUCV?V?UC7;V?V?UCUC7;V?UCUCV?V?UCUCV?V?UC79V?V?79UCV?V?UC79V&V&79UCV&V&797:V&V&V?V&V?7:V?V&7:U2V&V&7:7;V&V&7;TYV&V&TYTY7:TYTYTYV&7:U2U27:7;U2U27;U2U2U2U27;U2U27;7<U2U2TYTYTPTPTYTYTPTPTYTY7:TYTP7:TPTPTP7:TPTP7:TYTP7;TYTY7;TYTPTYTPTPUUUU7:UUTNUU7:UU7:YDY@YDY@YDY@7:7:S=S<7;S<S<7;S=S<7;7<S=S=S=7<S<S2S27<7=7=S2S<S<W0W07=7>W07>7?WIW0W07?W0WIW0WIWIY;Y;W+7>7>W+W+W+Y;Y;W+7>Y;Y;7>Y;W0W0WIW0W0W0WIWIW+W+7<7=W+W+7=7>7>W&W&W+W+W+7>W+7>W+W+W+W&W&W&W+W&W9W&W9W9W9W9W2W97;W9W9W+W+7;W+7;W+W9W+VS7;VSVSW+W+7;W+VSW+VSW+W9W97:7;W1W17;W9W1W1W1W9W9W9W2W2W9W9W9W2W9W9W978W9VSW9VS7778W+W+W+VYW+VYW+77W+VY77W+W+W+Y;Y;Y;77VY77VYVYY;Y;VYY;X&76X&X&7677X&X&VYVY777878X&VYVY78X&79X&X&X&VYX&VY7879X&X&X&VYX&X&X&7879X&X&X&79X&X&VYVYX&X&VY7878X&79X&VYX&VYVY7879VYVYVYVYWCVYX&X&78X&X&X&VYX&VY77VY78VWVWX&VWX&77X&X&VWVW77VWX&X&X&7777VWVWVWW:77W:W:77WVW:WVW:77W:W:7778W:W:78W/W:7979W/W:7:W/W/7:W/7:W/W:7;W/W/7;W/W:7;W:W:7;W/W:W/W:W:W/W:W/W:W/W/W:W<W:W<W:78W:W:W<W<78W<78W<W:W:W:78W<W<7879W:W:W<W<W:W:W<W<78W<78W<W:W<W:W:78W<78W<W<W<W:W<W:W<77W<W<W<W:W<W:W:76W?W?W?W<W<W<7676W?W?W?76W?W<W<W<W?W<W<W<W<W<75W<75W?W?W<W?W?W?W<W<W<74W<W<W<W?W<73W<W<73TNV#74TO7475UQ75UQ767777TNUJ78UJ78UJUJTNTN78TN78TNUJ79UJTNUJ79TNTN79TN79TNTNTNTNTNUJ79797:UJ7;UJ7;UJUJ7;TN7<TNUJ7<UJUJ7<7=UJUJTNUUTN7=TN7=UUUU7=X&VYVYX&X&7=7>W.W.W.7>W.WHW.W.7=WH7>WHWHWH7>7?WHWH7?7@WHWH7@W.WHW.W.W.WH7?WHW.W<W<7?W<X&7?X&W<W?7?W?7@W?W=W?W=7?W=W?W?7?WXW=7@W,W?W,7@W?W?7@W?7@W?W?W?W?W?7@W?W,7@W,7A7AW?W?W?WX7A7B7CWXWXWX7CWX7CW4W47CW4W4W4WXWXWXX#WXX#X#X#7AUNUNUNUQUQ7A7BUQ7B7CUNTJTJTCTCTJTJTCTJT-T-UHUHUHUHUH7@UHUH7@UHSC7@SCT$X0X0X07@7@W$W$W$7@X-W$W$X-X-7@X-7@X-X-X-X-X-7@X-X-X-X-7@X-X-7@7AX-W$X-W$X-X-W$X-W$7?W$W$X-X-7?X-W$7?W$7@W$X-W$X-WXW4WXW4WXWXWX7>WX7>WX7?WX7?WXWXWDWD7?WDWX7?W4W47?W4W4W47?TK7@TK7@TKTFTKSZ7@SB7A7ASZSB7BSB7BSBSBSB7BSBSBSZSZ7BSZSB7BSBSBTF7BTF7CS0SOS0S0S0SOS0S0SOSO7A7BSOSO7BSOS0SOS0SOSO7ASOSOSOSOSO7A7A7BT&T&T&SM7BSMT&7BT&7CT&7CT&7DT&7D7ESMT&SMSMSM7DSMT&SMS5S57D7ES5S5SLSLS5S5S57D7DS5SQ7ES5SQS5SQ7DSQSQSQSQ7D7ESI7ESISQSQSQSISQSISQ7DSQSQ7DSQSQSQSISISYSYWAWAWAWYWAWAWA7BWY7BWYWY7BWYWYWYWAWA7BWAWY7BWYWYWAWA7BWYWAWAWYWYWAWYWAWYW(W(W(WBW(WBWBWB7>U(T/U(SLSLSL7>SL7>SLSLS9S97>7?S97?7@SLSQSQSQ7@SISI7@SISQ7@SQSI7@SKSKSKSKSK7@SKSKSKSQSKSQS:SQS:SQS:SQS:SI7=SI7>SKSKSKS:S:S:S:S@SKSKS@S@SKSKS@S@S@7:S@S@7:SYS@7;S@S@S@SYV)7:V)V)V-V-V-7:7:UET?7;V-V-T?T?V-V-7:T?V-7:7;T?UEUE7;UESRSQSR7;SR7;SRSR7;SQSRSRSR7;SRSRS@S@SRSRS@S@7:S@SR7:SRSRSRS8SRSRS8S8STS8S8S8S8STSTST77ST7778STSTS8S87879S879STSTUAUAUA79UAUA79UAUATITITIT=TIT=TI777879V3SFSRSFSFSRSR78SRS8S8S878STST78STSGSFSGSGT177T17878T279T279T2T1T2T2T2T279T279T2T2T2T=T279T279T2T2T=T=79T=T2T=T2T27879T2T2T=T=79T=T279T2T=T=79T=7:T=TIT=T=T=T=T=7979V37:V37:V37;7<V3V37<V3T2T2T=T2T2T27;V37;V3V3V3T2T27;V3T2T2T2V37:V3V3V3T=T=7:7;T=T=7;T=T27;T2T2T2T27;V3SGSGSUSUSGSGSGSUSGSG797:SG7:SGSUX>X>7:7;X>X>7;7<T77<T7T7T5T57<7=7=7>T7T7T7T5T7T5T7T5T7T7T5T57<7=T77=T7T7T2T2T9T9T2T2T9T9T2T0T0T0T0T2T0T0797:T0T0T2T27:T2T07:T0T0URURT2URV3V3URV3T278T2URURV3URURURV3UR77V3V377V3UR77URURV3V3URV3T2URT2UR75UR76UR7677URUR77URT278T2T2T2URT2URT2T276T0T0T0T2T276T276URT2URT2UR76URV3V3UR7676V3UR777778URURSUSUSG78SGSUSUSU77XDXDXDXFXF77XF7778XDXD78XF79XF79XFXDXDXFXDXDXDXFXFXD78XFXF7879XFXF79XF797:XDXD7:7;T7T7T0T0T7T0YWY9YWYWYWY9YWYWY9Y9YWYWY9Y9YWY9X1X1X)X)X1X1X)X)X)X1X)X)X1X1X)X)X1X)X)X)X1X1X)X)X1X1X)X)X1X1X1X)Y6Y6YBYBY6YBY6YBY6YBYBYBY6Y6YBYBY6Y6YBYBY6YBYBYBY6YBYBYBY6YBY6Y6YBYBY6Y6YBYBY6Y6Y6YBY6Y6YBYBY6Y6Y)Y.Y)Y.Y)Y.Y)Y.YJYJYWYWYJYJYWYWY5Y5Y.Y.Y.Y5Y.Y.Y.Y.Y.Z'Z'Z'Y.Z'Y.Y.Y.Z'Z'Z'Y.Z'Z'Z'Y.Z'YNYNZ%Z%YNYXYNYXYXYXYNYNYXYIYXYXYIYIYXYIYXYXYXYIYXYXYXYIYPYPYZYZYPYPYZYPYZYZYZYPYPYPX1X1YPYPYPX1YPYIYPYPYIYPYIYIYPYPYIYIYIYPYIYIYPYPYIYIYPYPYPYIYPYPX1X1YPX1X1X1YPYPX1X1YPX1YPX1YIYIYIX1YIX1YIX1YIYIYIX1YIYIX1X1X1YIX1YIX1X1X1X)X1X)X)X)WJWJW@W@WJWJW@W@UYTNUYUYUYTNUYUYUYTNUYTNVDVDVDTNVDVDTNTNULULTNULTNULTNTNTNULULULTNULULULULULTNULULULTNULULULTNTNULULTNTNV@V@TZV@UPUPUPUUUPUPUUUUUPUPUUUUY0Y0YKY0Y0Y0YKY0Y0Y)Y0Y0Y0Y0YKYKY0YKYKYKY0Y0YKYKY0Y0YKYKY0YKYKYKY0Y0YKY0Y0Y0Y0YKY0Y0YKYKY0Y0YKY0Y0Y0YKY0Y0Y0YKY0YKYKYKY0Y0Y0YKYKY0Y0YKYKY0Y0YKY0Y0Y0YKYKY0Y0YKY0YKY0YKY0Y)Y)Y0Y)Y0Y)Y0Y)Y)Y)Y0Y0Y)Y)Y0Y0Y)Y0Y0Y0Y)Y)Y0Y0Y)Y0Y0Y0Y)Y)Y0Y0Y)Y)Y0Y0Y)Y)Y0Y)Y0Y)Y0Y)Y0Y)Y0Y0Y)Y)Y0Y0Y0Y)Y0Y0Y0Y)Y0Y)Y0Y)Y0Y0Y)Y)Y0Y)Y)Y)Y.Y.Y.Y)Y.Y.Y)Y)Y.Y.Y)Y)Y.Y.Y)Y)Y.Y.Y.Y.Y)Y)Y)Y.Y)Y.Y)Y)Y.Y.Y)Y)Y)Y.Y.Y.Y)Y)Y)Y.Y)Y)Y)Y.Y.Y.Y)Y)Y.Y.Y)Y)Y.Y.Y)Y)Y0Y0Y0Y)Y)Y)Y0Y)Y0Y0Y)Y.Y)Y)Y)Y)Y)Y.Y)Y.Y)Y)Y.Y.Y)Y.Y)Y.Y)Y.Y)Y)Y.Y.Y)Y.Y)Y.Y)Y.Y.Y.Y)Y.Y.Y.Y.Y)Y)Y)Y)Y)Y.Y.Y)Y.Y.Y.Y0Y0Y0Y)Y0Y)Y0Y0Y0Y0Y0Y)Y0Y0Y0Y)Y0Y)Y)Y)Y0Y)Y0Y)Y0Y)Y)Y)Y)Y)Y0Y)Y)Y)Y)Y.Y)Y.Y.Y.Y)Y.Y)Y)Y)Y.Y)Y.Y.Y.Y.Y)Y)Y.Y.Y.Y)Y.Y)Y)Y.Y.Y)Y.Y)Y.Y)Y.Y)Y.Y)Y.Y0Y)Y0Y)Y)Y)Y0Y0Y)Y)Y0Y)Y0Y)Y0Y)Y)Y)Y0Y0Y)Y)Y0Y0Y)Y)Y)Y0Y)Y)Y)Y.Y)Y.Y.Y.Y)Y.Y.Y.Y0Y0YKYKYKY0YKYKY0Y0YKYKY0Y0Y0YCY0YCY0Y0Y0Y0Y0YKY0Y0YKYKY0Y0YKYCY0YCYCYCYKYCYKYCYCYCY0Y0YCYCY0YCY0YCY0YCYCYCYKYKYCYCYKYKYCYCYKYKYCYCYKYCYCYCYCYKYCYCYKYCYCYCYKYKYCY.YCY.YCY.YCY.Y.Y.YKYKYKY.YKYKYKY.YKY.YKY.YKY.Y.Y.YKYKY.YKY.Y.Y.Y.Y.YKY.YKYKYKY.YKYKYKY.Y.YKYKY.Y.YKYKY.Y.YKY.YKY.YKYKY.YKYKYKYKY.YKYKY.Y.YKY.YKYKYKZ)YKYKZ)Z)Z)Z)Z)YKZ)Z)Z)YKYKZ)Z)Z)YKZ)YKZ)Z)Z)Z)YKYKZ)YKZ)YKYKZ)Z)Z)Z)Z)YKZ)Z)Z)YKZ)YKYKYKZ)Z)YKYKYKYOYKYOYOYKYOYOY.Y.YKY.Y.Y.YKYKYKY.YKYKYKY.YKY.YKY.Y.Y.YKYKY.Y.Y.Y.YKY.Y.Z'Z'Z'Y.Z'Y.Z'Y.Z'Y.Z'Y.Z'Y.Z'Y.Y.Y.Z'Y.Y.Y.Z'Y.Z'Z'Z'Z'Z'Y.Z'Y.Z'Y.Z'Y.Z'Y.Y.Y.Z'Y.Z'YMY.YMYMY.Z'Z'Z'Y.Z'Z'Z'Y.Y.Y.Z'Y.Y.Y.Z'Z'Z'YMYMZ'Z'YMYMY.Y.Y.Z'Y.Z'Z'Z'YKYKYKY.YKY.Y.Y.YKY.Y.Y.YKY.YKY.YKY.YKY.YKY.YKY.YKYKYKY.YKY.Y.Y.YKY.YKY.YKY.YKY.YKY.YKY.YKYKYKY.YKY.Y.Y.YKY.YKY.Y.Y.YKY.YKY.YKY.Y.Y.Z)Y.Y.Y.Y.Z)Y.Y.Z)Z)Y.Y.Z)Y.YKYKZ)Z)Z)Z)Y.Y.Z)Y.Z)Z)Y.Y.Z)Z)Y.Z)Z)Z)Y.Z)Z)Z)Y.Y.Y.Z)Y.Y.Y.Z)Y.Y.Z)Y.Y.Y.Y.Z)Y.Y.Z)Z)Z)Z)Y3Y3Y.Y.Z)Z)Y.Y.Z)Z)Z)Z$Z)Z$Z$Z$Z)Z$Z)Z$Z)Z$Z)Z$Z)Z$Z)Z$Z$Z$Z#Z$Z#Z$Z)Z#Z#Z#Z#Z#Z)Z#Z)Z#Z)Z)Z)Z)YOZ)YOZ)YOYOYOZ)YOYOZ)Z)YOYOZ)Z)YOYOZ)YOZ)YOZ)Z)Z)YOZ)YOYOYOYOZ)YOYOZ)Z)Z)YOZ)Z)YOYOZ)YOYOYOY.Y.Y.Z$Y.Y.Y.Z$Y.Y.Z$Z$Y.Y.Y.Z$Y.Y.Z$Z$Y.Z$Y.Y.Y.Z$Z$Z$Y.Z$Z$Z$Y.Y.Y.Z$Y.Y.Z$Z$Y.Z$Z$Z$YOYAYAYAYOYAYOYOYAYAYAYOYAYAYOYOYAYAYOYAYOYAYOYAYOYOYOYAYOYAYOYOYAYAZ(Z(YOYAYAYAYOYAYAYAYAYAYOYOYOYAYOYOYOYAYOYOYAYAYOYOYOYAYOYOYOYOYAYAYOYOYAYOYAYAYOYAYAYAYOYOYOYAYAYAYOYOYOYAZ'Z'YMZ'Z'Z'YMYMZ'Z'YMYMZ'Z'YMYMZ'Z'YMZ'YMZ'YMYMZ'Z'YMYMZ'Z'YMYMYMYMYMZ'Z'Z'YMZ'YMZ'YMYMZ'Z'YMZ'Z'Z'YMYMYMYMY/YMYMYMYMY/Y/YMY/Y/Z$Z$Y2Y2Z$Z$Z$Y2Z$Y2Y2Y2Z$Z$Y2Y2Z$Z$Y2Y2Z$Z$Y2Y2Z$Y2Z$Y2Z$Y2Y2Y2Z$Y/Z$Y/Z$Y/Z$Z$Z$Y/Z$Z$Z$Y/Y/Y/Z$Z$Z$Y2Z$Z$Z$Y2Y2Y/Y2Y2Y2Y/Y2Y2Y2Y/Y2Y2Y/Y/Y2Y2Y/Y/Y2Y2Y/Y/Y2Y2Y/Y/Y2Y2Y/Y/Y/Y2Y/Y/Y2Y2Y/Y/Y2Y/Y/Y/Y/Y2Y/Y/Y2Y2Y/Y2Y2Y2Y/Y2Y2Y2Z$Z$Z$YAYAYAZ$Z$Z$Z$YAYAZ$Z$YAYAZ$YAZ$YAYAY2Y2Y2Y2Y2YAY2YAZ(Z(Z(Y2Z(Z(Z(Z(Y2Y2Y2Y2Y2Z(Y2Z(Z(Z(YRYRZ(YRYRYRYRYRZ(Z(Z(YRYRY/Y/Y2Y2Y/Y/Y/Y2Y/Y/Y2Y2Y2Y/Y2Y2Y/Y/Y2Y2Y/Y2Y2Y2Y/Y/Y/Y?Y/Y/Y?Y?Y/Y?Y/Y?Y/Y?Y/Y/Y?Y?Y2Y2Y?Y2Y2Y2Y2Y?Y2Y2Y/Y/Y2Y2Y/Y2Y2Y2Y2Y2Y2Y-Y2Y2Y-Y-Y2Y-Y-Y-Y2Y2Y-Y-Y2Y2Y2Y1Y-Y1Y-Y-Y2Y2Y2Y1YGYGZ'YGYGYGY?Y?Y?Y?Y1Y1Y?Y?Y1Y1Y?Y1Y1Y1Y?Y?Y4Y4Y4Y4Y1Y4Y4Y?Y4Y4Y4Y?Y?Y?Y4Y?Y4Y?Y?Y?Y1Y1Y1Y?Y1Y?Y1Y?Y1Y1Y?Y?Y?Y1Y?Y?Y1Y1Y?Y1Y1Y1Y?YIY?Y?YIYIY?YIYIYIY?Y?YIYIY?YIYIYIY?YIY?YIY?YIY?Y?Y?YIYIYIY?YIYIYIY?Y?YIYIY?YIYIYIZ&Z&VXVXVXVUVXVXVUVUVXVUVUVUVRVRX+X+VRX+X+X+VRVRVRX+W6W6W6X*W6W6X*X*W6W6X*X*W)W)WXWXW)W)WXW)WXX/WXWXX/X/WXWXX/X/WXWXWXX/WXX/UCTYUCTYUCTYTYTYTYTNTYTYTZTZU3U3TZTZU3U3TNU3TNU3TNU3TNTNU3U3TNTNTZTZU3U3TZTZU3U3TZTZU3U3TZTZTZV@TZTZV@V@TZTZTZV@TZV@V@V@TZV@TZV@TZV@TZV@TZTZTZV@TZTZV@V@TZTZTZUUTZTZUUUUTZTZUUUUTZTZUUUUTZTZUUUUTZTZUUUUTZTZUUUUTZTZUUUUTZTZUUUUTZV@TZV@TZV@TZV@TZV@TZV@U4U4U9U9U4U3U4U3U4U3U9U3TNTNU3U3TNTNU3U3TNTNTNU8TNU8U8U8UUUUU>U>UUUUU>U>V@UUV@UUV@UUV@UUV@UUV@V@V@V@V@UUTZV@V@V@TZV@TZV@TZTZTZV@TZTZTZV@TZV@V@V@TZV@TZV@V@UUV@UUUUUUV@UUUUUUV@V@UUUUV@UUV@UUV@UUV@UUV@UUV@V@UUUUYDYDYDY@YDYDY@Y@YDYDYDY@Y@YDYDYDY@YDYDYDYKYKYDYDYKYKYKYDYDYKYDYKYKYKYDYKYKYKYDYDYKYKYDYDYKYKYDYDYOYOYKYOYKYKYKYHYHYHYKYHYOYOYKYOYKYOYKYOYOYOYOYQYOYQYOYQYOYOYQYQYOYOYQYQYQYQYOYOYQYQYOYOYQYQYQYOYRYRZ(Z(YRYRZ(YRZ(YRZ(Z(YRYRZ(YRYRYRZ(YRZ(YLZ(YLYLYLZ(YLYRY-Y-Y-YYYYYUYUYYYUYYYUYYYUYUYUY1Y1Y-Y1Y1Y1Y-Y1Y-Y1Y-Y-YVYVY1Y1YVYVYVY1Y1Y1YVYVY1Y1YVY1Y1YVYVYVY1Y1YVYVY1Y1Y1YVY1YVYVYVY1YVYVYVY1Y1YVYVY1YVYVYVY;Y;Y,Y;Y,Y;Y,Y,Y,Y,Y,Y;Y,Y,Y,Y;Y;Y;X&X&Y;X&X&X&W#W#X&W#W#W#W#X&W#W#X&X&W#W#X&X&W#W#X&X&W#W#X&X&W#W#X&X&W#W#X&X&W#W#X&X&W#W#X&X&VWWVVWVWVWWVVWWVVWWVVWWVWVWVWVW/WVWVVWVWVWWVVWVWWVWVVWWVVWWVVWVWWVWVVWWVVRVRWSVRVRVRWSWSVRVRVRX$VRX$X$X$VRVRVRX$VRX$X$X$VRVRVRX$VRX$VRVRX$VRX$X$VRVRX$X$VRVRX$X$VRVRX$X$VRVRX$X$W'W'X$X$W'X$X$X$W'W'X$X$W'W'X$X$VRVRW'VRVRVRX$X$VRX$VRX$VRX$X$X$X$X$W/W/X$X$W/X$X$X$X$W/W/W/X$W/X$X$W/W/X$X$W/W/X$W/W/W/X$W/X$X$X$X$W/W/X$X$W/W/X$X$W/W/X$X$W/W/X$X$W/W/W/W/X$W/W/W/X$W/W'W'X$X$W'X$X$X$W/W/W/X$W/X$X$X$W/X$X$X$W/W/W/X$W/X$X$X$X$X$W/W/X$X$W/W/X$X$W/X$X$X$W'W'W/W/W/W'W/W/W'W'W/X$W/W/X$X$W/W/X$X$W/W/X$W/W/W/W/X$W/W/W'W'W/W/W/W/W/W'W/W/W/W'W/W'W'W'X$X$X$W/W'X$W'X$W'W'X$X$W'W'X$W'W'X$W'X$W'X$W'W'X$X$W'X$WVWVWVW/W/W/WVWVW/W/WVWVW/W/W:W:W/W/W:W:X$X$X$W'W'W'X$X$X$W'X$X$W'X$X$X$X$W'W'W'W'X$W'X$X$X$X$W'X$X$W'W'X$W'X$X$X$W'X$X$W'W'X$W'X$W'X$X$W'W'X$X$W'W'X$X$W'W'X$X$W'W'X$W'X$W'X$X$W'W'W'X$W'X$X$X$X$X$X$W'X$X$W'W'X$X$W'W'X$X$W'W'X$W'X$W'X$X$X$W'X$X$W'W'X$X$W'X$W'W'X$W'X$X$X$W'X$X$W'W'X$W'W'W'X$X$W'W'X$X$X$W'X$X$W'W'X$W'X$W'X$X$W'W'X$X$W'W'X$W'W'W'W'W'X$X$X$X$W'W'W'W'X$X$X$X$W'W'W'VRW'W'VRVRW'W'VRVRW'VRWXWXWPWPWPWPWPWXWXWPWPWPWXWXWPWPWXWPWXWXWXWXWPWPWPWPWWWWWPWPWWWWWPWWWPWWWPWPWPWWWPWWWWWWWPWPWWWPWPWPWWWWWPWWWWWWWPWPWWWWWPWWWPWWWPWPWPWWWPWPWWWWWPWWWWWWWPWWWWWWWXWXWPWPWXWPWPWPWPWXWPWPWPWWWPWWWPWPWPWWWPWPWWWPWPWPWPWWWPWWWWWWV&V&UCV&UCV&UCV&UCV&V&V&UCV&UCUCUCUCV?V?UCUCV?V?UCUCV?V?UCUCV?V?UCUCV?V?UCUCUCV?UCUCV?V?UCUCV&V&UCUCV&V&UCUCV&V&UCV&V&V&V?V&V?V&V?V?U2U2U2V&U2U2V&V&U2U2V&TYV&V&V&V&V&TYV&V&U2U2V&V&U2U2V&V&U2U2V&V&U2U2V&V&U2U2V&V&U2U2V&V&U2U2TYTYTPTYTYTPTPTPTPTYTPTPTYTYTPTYTYTYTPTYTPTYTPTPUUUUTNUUTNTNUUUUY@YDY@YDY@YDY@YDS<S=S<S=S=S=S<S<S<S<S<S=S<S=S=S=S<S=S<S<S=S=S<S<S<S2S<S<S2S2S<S2S2S2S<S2W0W0WIWIW0WIWIWIW0W0W0WIWIW0WIWIWIW0WIW0Y;Y;W+W+Y;Y;Y;W+W+Y;W+W+W+Y;W+W+W+W+W&W&W+W+W&W+W+W+W+W&W+W+W&W+W&W&W&W+W+W+W&W+W&W+W&W+W9W+W9W9W9W+W9W+W9W+W9W9VSW+VSW+W+W+VSW+W9W9XXW1W9W9W1W9W1W1W1W9W9W9W9VSY;Y;W+Y;Y;Y;W+W+W+W+W+VYY;Y;W+W+Y;VYY;VYY;Y;VYY;X&VYX&X&VYVYX&X&VYVYX&X&VYVYVYX&VYX&X&X&X&X&VYX&VYVYVYX&X&X&VYX&VYVYVYX&VYVYX&X&VYX&VYVYX&X&VYX&X&VYVYVYVYX&VYVYVYX&VYX&VYX&VYVYX&X&X&VYX&X&VYVYVYX&VYVYVYX&VYX&VYX&VYVYX&VWX&X&VWVWX&VWX&X&X&VWX&VWVWVWW:WVW:W:WVWVW:WVWVWVW:WVWVWVWVW:WVWVW:W:W/W/W:W:W:W/W:W:W/W/W:W/W:W/W:W:W/W/W:W/W:W/W:W:W:W/W:W:W/W/W:W/W:W/W:W:W/W/W:W/W:W<W:W:W:W<W:W<W:W<W:W:W:W<W<W<W<W<W:W:W<W<W:W<W<W<W:W<W:W<W:W<W:W:W:W<W:W:W:W<W:W<W<W<W<W<W<W?W<W<W?W?W<W<W<W?W<W?W<W?W<W?W?W?W<W<W<W?W<W<W<W?W<W?W<W?TNTNV#TNTNTNV#TNTOUQTOUQTOTOTOUQUQUQTOUQTOUQTOTOUQUQTOUQUJTNUJUJUJTNUJTNTNTNUJTNTNTNUJTNUJTNUJUJUJTNTNTNTNTNUJUJTNTNUJTNUJTNTNTNUJTNUJTNTNTNUJUJTNTNUJTNUJTNUJUJTNTNUJTNTNTNUJTNUJTNUJUJUJTNUJUJTNTNUJUJTNTNUJTNTNUUTNUUTNUUUUUUX&X&VYVYX&X&VYVYX&X&VYX&W.W.W.WHW.W.W.WHW.WHWHWHW.WHW.W.WHWHW.WHWHWHW.W.WHWHW.W.WHWHWHW.WHW.WHW.X&W<X&X&X&W<W<W<W?W?W?W=W?W=W=W=W?W=W?W=WXWXW=W=W=WXW=W=W,W?W,W,W,W?W,W?W,W,W,W?W?W?W,W,W,W,W,W?W,W?W,W?W,W,W?W,WXX0X0X0WXWXX0X0WXX0X0X0WXW4W4W4WXWXWXW4WXW4W4W4T@UNUNUNUNUQUNUNUQUQUNUQUQUQUNUNUQUNUQUNUHUHUDUDUHUHUDUDSCT$SCT$X0X0X0W$X0X0X0W$X-X-W$W$W$X-W$X-W$X-W$X-X-X-X-W$X-X-X-W$X-X-W$W$X-W$W$W$W$X-W$W$W$X-W$W$X-X-W$X-W$X-W$X-WXWXWXWDWXWDWDWDWXWDWXWDWXWXWXWDWDWDWXWDWXWXWXW4WXW4W4W4TFTKTKTKTKTKTFTKTFTKTFTFSZSZSZSBSZSZSBSBSZSZSBSBSZSZSBSZSZSZSBSZSZSZSBSBSZSZSBSBSBSZSBSBTFTKTFTKTFTKTFTKSOSOS0S0SOSOS0S0SOSOS0S0SOT&SOSOSOT&SOT&SOSOSOT&SOSOT&T&T&T&T&SMT&T&T&SMT&SMT&SMT&SMT&SMT&SMT&T&T&SMSMSMT&SMT&SMT&SMT&SMS5SLSLSLSLS5SLSLS5SQS5SQS5S5SQSQSQS5SQSQS5SQS5SQSQSISISISQSQSQSISQSISQSQSQSISQSQSISISQSQWAWAWYWYWAWAWYWYWAWYWYWYWAWAWYWAWYWAWYWYWYWAWYWYT/U(T/U(SLS9SLS9SLS9SLSLS9S9S9SLS9S9SLSLS9S9S9SLS9SLSLSLSQSISQSISQSISQSISQSISQSISQSQSQSKSKSKSQSKSISISISKSISKSISKS@SYS@S@SYSYS@SYSYSYS@S@V)TTV)TTV-V-V-T?T?V-T?T?T?UET?T?V-T?T?T?V-T?T?T?V-V-T?T?UEUET?T?SQSQSRSQSRSQSRSRSQSQSQSRSQSRSRSRS@S@SRS@S@S@SRS@S8S8S8STSTS8STSTS8S8S8STS8S8S8STS8S8STSTS8S8STSTUAUAUAT3UAUAT3UATTTTTTV3TTTTV3V3TTV3V3V3SFSRSFSRS8STS8S8SFSTSFSTT1T1T2T2T1T2T1T1T1T1T2T2T2T2T1T2T1T2T1T2T2T2T=T=T2T=T2T2T=T=T2T=T2T=T2T2T2T=T2T=T2T=T2T2T=T=T2T=T=T=T2T=T=T=T2T=TITIT=TIT=TIT=T=T=V3T=T=V3V3T=V3T=V3T=V3T=V3T=V3T=V3T=T2V3V3T2T2V3V3T2V3T2T2V3V3T2V3V3V3T2T2T2V3T2V3V3V3T=T=T2T2T=T=T2T2T=T=T2T=T=T=T2T=T2V3V3V3SGSGSGSUSGSUSUSUSGSUSGSUX>XFXFXFXFX>XFXFX>X>XFXFX>XFXFXFT5T5T7T5T7T5T7T7T5T5T7T5T5T5T7T5T5T5T7T5T5T5T7T7T5T5T5T7T5T5T7T7T0T2T0T0T2T2T0T2T0T2T0T0T0T2T0T0URURT2URURV3URURV3URURURV3V3URV3T2URT2URT2T2T2URT2T2T2URT2URURURT2URT2T2T2URT2T2T2T2T0T0T0T2T0T0T2URT2URT2URURURURV3URV3V3V3URURURV3URURURV3URURV3V3URURSGSUSUSUXFXFXDXDXFXFXDXFXDXFXDXFXFXFXDXFXFXFXDXFXDXFXDXDXFXFXDXFXDXFXDXDXFXFXDXDXFXFXDXFXFXFXDXFXDXFXDXDXFXFXDXDT7T0T7T7T0T0T7T7",T=["Africa/Abidjan","Africa/Accra","Africa/Addis_Ababa","Africa/Algiers","Africa/Asmara","Africa/Bamako","Africa/Bangui","Africa/Banjul","Africa/Bissau","Africa/Blantyre","Africa/Brazzaville","Africa/Bujumbura","Africa/Cairo","Africa/Casablanca","Africa/Ceuta","Africa/Conakry","Africa/Dakar","Africa/Dar_es_Salaam","Africa/Djibouti","Africa/Douala","Africa/El_Aaiun","Africa/Freetown","Africa/Gaborone","Africa/Harare","Africa/Johannesburg","Africa/Juba","Africa/Kampala","Africa/Khartoum","Africa/Kigali","Africa/Kinshasa","Africa/Lagos","Africa/Libreville","Africa/Lome","Africa/Luanda","Africa/Lubumbashi","Africa/Lusaka","Africa/Malabo","Africa/Maputo","Africa/Maseru","Africa/Mbabane","Africa/Mogadishu","Africa/Monrovia","Africa/Nairobi","Africa/Ndjamena","Africa/Niamey","Africa/Nouakchott","Africa/Ouagadougou","Africa/Porto-Novo","Africa/Sao_Tome","Africa/Tripoli","Africa/Tunis","Africa/Windhoek","America/Adak","America/Anchorage","America/Anguilla","America/Antigua","America/Araguaina","America/Argentina/Buenos_Aires","America/Argentina/Catamarca","America/Argentina/Cordoba","America/Argentina/Jujuy","America/Argentina/La_Rioja","America/Argentina/Mendoza","America/Argentina/Rio_Gallegos","America/Argentina/Salta","America/Argentina/San_Juan","America/Argentina/San_Luis","America/Argentina/Tucuman","America/Argentina/Ushuaia","America/Aruba","America/Asuncion","America/Atikokan","America/Bahia","America/Bahia_Banderas","America/Barbados","America/Belem","America/Belize","America/Blanc-Sablon","America/Boa_Vista","America/Bogota","America/Boise","America/Cambridge_Bay","America/Campo_Grande","America/Cancun","America/Caracas","America/Cayenne","America/Cayman","America/Chicago","America/Chihuahua","America/Ciudad_Juarez","America/Costa_Rica","America/Coyhaique","America/Creston","America/Cuiaba","America/Curacao","America/Danmarkshavn","America/Dawson","America/Dawson_Creek","America/Denver","America/Detroit","America/Dominica","America/Edmonton","America/Eirunepe","America/El_Salvador","America/Fort_Nelson","America/Fortaleza","America/Glace_Bay","America/Goose_Bay","America/Grand_Turk","America/Guadeloupe","America/Guatemala","America/Guayaquil","America/Guyana","America/Halifax","America/Havana","America/Hermosillo","America/Indiana/Indianapolis","America/Indiana/Knox","America/Indiana/Marengo","America/Indiana/Petersburg","America/Indiana/Tell_City","America/Indiana/Vincennes","America/Indiana/Winamac","America/Inuvik","America/Iqaluit","America/Jamaica","America/Juneau","America/Kentucky/Louisville","America/Kentucky/Monticello","America/Kralendijk","America/La_Paz","America/Lima","America/Los_Angeles","America/Lower_Princes","America/Maceio","America/Managua","America/Manaus","America/Marigot","America/Martinique","America/Matamoros","America/Mazatlan","America/Menominee","America/Merida","America/Mexico_City","America/Miquelon","America/Moncton","America/Monterrey","America/Montevideo","America/Montserrat","America/Nassau","America/New_York","America/Nome","America/Noronha","America/North_Dakota/Beulah","America/North_Dakota/New_Salem","America/Nuuk","America/Ojinaga","America/Panama","America/Paramaribo","America/Phoenix","America/Port-au-Prince","America/Port_of_Spain","America/Porto_Velho","America/Puerto_Rico","America/Punta_Arenas","America/Rankin_Inlet","America/Recife","America/Regina","America/Rio_Branco","America/Santarem","America/Santiago","America/Santo_Domingo","America/Sao_Paulo","America/Scoresbysund","America/Sitka","America/St_Barthelemy","America/St_Johns","America/St_Kitts","America/St_Lucia","America/St_Thomas","America/St_Vincent","America/Swift_Current","America/Tegucigalpa","America/Thule","America/Tijuana","America/Toronto","America/Tortola","America/Vancouver","America/Whitehorse","America/Winnipeg","America/Yakutat","Antarctica/Casey","Antarctica/Davis","Antarctica/DumontDUrville","Antarctica/Macquarie","Antarctica/Mawson","Antarctica/McMurdo","Antarctica/Rothera","Antarctica/Syowa","Antarctica/Troll","Antarctica/Vostok","Arctic/Longyearbyen","Asia/Aden","Asia/Almaty","Asia/Amman","Asia/Anadyr","Asia/Aqtau","Asia/Aqtobe","Asia/Ashgabat","Asia/Atyrau","Asia/Baghdad","Asia/Bahrain","Asia/Baku","Asia/Bangkok","Asia/Barnaul","Asia/Beirut","Asia/Bishkek","Asia/Brunei","Asia/Chita","Asia/Colombo","Asia/Damascus","Asia/Dhaka","Asia/Dili","Asia/Dubai","Asia/Dushanbe","Asia/Famagusta","Asia/Gaza","Asia/Hebron","Asia/Ho_Chi_Minh","Asia/Hong_Kong","Asia/Hovd","Asia/Irkutsk","Asia/Jakarta","Asia/Jayapura","Asia/Jerusalem","Asia/Kabul","Asia/Kamchatka","Asia/Karachi","Asia/Kathmandu","Asia/Khandyga","Asia/Kolkata","Asia/Krasnoyarsk","Asia/Kuala_Lumpur","Asia/Kuching","Asia/Kuwait","Asia/Macau","Asia/Magadan","Asia/Makassar","Asia/Manila","Asia/Muscat","Asia/Nicosia","Asia/Novokuznetsk","Asia/Novosibirsk","Asia/Omsk","Asia/Oral","Asia/Phnom_Penh","Asia/Pontianak","Asia/Pyongyang","Asia/Qatar","Asia/Qostanay","Asia/Qyzylorda","Asia/Riyadh","Asia/Sakhalin","Asia/Samarkand","Asia/Seoul","Asia/Shanghai","Asia/Singapore","Asia/Srednekolymsk","Asia/Taipei","Asia/Tashkent","Asia/Tbilisi","Asia/Tehran","Asia/Thimphu","Asia/Tokyo","Asia/Tomsk","Asia/Ulaanbaatar","Asia/Urumqi","Asia/Ust-Nera","Asia/Vientiane","Asia/Vladivostok","Asia/Yakutsk","Asia/Yangon","Asia/Yekaterinburg","Asia/Yerevan","Atlantic/Azores","Atlantic/Bermuda","Atlantic/Canary","Atlantic/Cape_Verde","Atlantic/Faroe","Atlantic/Madeira","Atlantic/Reykjavik","Atlantic/South_Georgia","Atlantic/St_Helena","Atlantic/Stanley","Australia/Adelaide","Australia/Brisbane","Australia/Broken_Hill","Australia/Darwin","Australia/Eucla","Australia/Hobart","Australia/Lord_Howe","Australia/Melbourne","Australia/Perth","Australia/Sydney","Etc/GMT","Etc/GMT+1","Etc/GMT+10","Etc/GMT+11","Etc/GMT+12","Etc/GMT+2","Etc/GMT+3","Etc/GMT+4","Etc/GMT+5","Etc/GMT+6","Etc/GMT+7","Etc/GMT+8","Etc/GMT+9","Etc/GMT-1","Etc/GMT-10","Etc/GMT-11","Etc/GMT-12","Etc/GMT-2","Etc/GMT-3","Etc/GMT-4","Etc/GMT-5","Etc/GMT-6","Etc/GMT-7","Etc/GMT-8","Etc/GMT-9","Etc/UTC","Europe/Amsterdam","Europe/Andorra","Europe/Astrakhan","Europe/Athens","Europe/Belgrade","Europe/Berlin","Europe/Bratislava","Europe/Brussels","Europe/Bucharest","Europe/Budapest","Europe/Busingen","Europe/Chisinau","Europe/Copenhagen","Europe/Dublin","Europe/Gibraltar","Europe/Guernsey","Europe/Helsinki","Europe/Isle_of_Man","Europe/Istanbul","Europe/Jersey","Europe/Kaliningrad","Europe/Kirov","Europe/Kyiv","Europe/Lisbon","Europe/Ljubljana","Europe/London","Europe/Luxembourg","Europe/Madrid","Europe/Malta","Europe/Mariehamn","Europe/Minsk","Europe/Monaco","Europe/Moscow","Europe/Oslo","Europe/Paris","Europe/Podgorica","Europe/Prague","Europe/Riga","Europe/Rome","Europe/Samara","Europe/San_Marino","Europe/Sarajevo","Europe/Saratov","Europe/Simferopol","Europe/Skopje","Europe/Sofia","Europe/Stockholm","Europe/Tallinn","Europe/Tirane","Europe/Ulyanovsk","Europe/Vaduz","Europe/Vienna","Europe/Vilnius","Europe/Volgograd","Europe/Warsaw","Europe/Zagreb","Europe/Zurich","Indian/Antananarivo","Indian/Chagos","Indian/Christmas","Indian/Cocos","Indian/Comoro","Indian/Kerguelen","Indian/Mahe","Indian/Maldives","Indian/Mauritius","Indian/Mayotte","Indian/Reunion","Pacific/Apia","Pacific/Auckland","Pacific/Bougainville","Pacific/Chatham","Pacific/Chuuk","Pacific/Easter","Pacific/Efate","Pacific/Fakaofo","Pacific/Fiji","Pacific/Funafuti","Pacific/Galapagos","Pacific/Gambier","Pacific/Guadalcanal","Pacific/Guam","Pacific/Honolulu","Pacific/Kanton","Pacific/Kiritimati","Pacific/Kosrae","Pacific/Kwajalein","Pacific/Majuro","Pacific/Marquesas","Pacific/Midway","Pacific/Nauru","Pacific/Niue","Pacific/Norfolk","Pacific/Noumea","Pacific/Pago_Pago","Pacific/Palau","Pacific/Pitcairn","Pacific/Pohnpei","Pacific/Port_Moresby","Pacific/Rarotonga","Pacific/Saipan","Pacific/Tahiti","Pacific/Tarawa","Pacific/Tongatapu","Pacific/Wake","Pacific/Wallis"];if(W=+W,!(-90<=(Y=+Y)&&Y<=90&&-180<=W&&W<=180))throw new RangeError("invalid coordinates");if(90<=Y)return"Etc/GMT";for(var V=-1,S=48*(180+W)/360.00000000000006,U=24*(90-Y)/180.00000000000003,Z=0|S,$=0|U,K=96*$+2*Z,K=56*X.charCodeAt(K)+X.charCodeAt(K+1)-1995;K+T.length<3136;)K=56*X.charCodeAt(K=8*(V=V+K+1)+4*($=0|(U=2*(U-$)%2))+2*(Z=0|(S=2*(S-Z)%2))+2304)+X.charCodeAt(K+1)-1995;return T[K+T.length-3136]}"undefined"!=typeof module&&(module.exports=tzlookup);

;
// Consulta pública de Ember: https://ember.dpgu.me/developers/api/
const Ember = (() => {
  const { RRule, RRuleSet } = typeof module === 'undefined' ? globalThis.rrule : require('./vendor/rrule-2.8.1.min.js');
  const BASE = 'https://ember-mass-times.dpgu.workers.dev';
  const WEB = 'https://ember.dpgu.me';
  const MILISEGUNDOS_DIA = 864e5;
  const FRECUENCIAS = new Set([RRule.YEARLY, RRule.MONTHLY, RRule.WEEKLY, RRule.DAILY]);
  const formatos = new Map(), semanas = new WeakMap();

  function urlCerca(lugar, radio) {
    const parametros = new URLSearchParams({ lat: lugar.la.toFixed(3), lng: lugar.lo.toFixed(3), radiusKm: radio, kind: 'mass', limit: 80 });
    return `${BASE}/churches/near?${parametros}`;
  }

  function urlNombre(q) {
    return `${BASE}/churches?${new URLSearchParams({ q, kind: 'mass', status: 'active', limit: 12 })}`;
  }

  function formato(zona) {
    if (!formatos.has(zona)) formatos.set(zona, new Intl.DateTimeFormat('en-GB', {
      timeZone: zona, year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric', hourCycle: 'h23',
    }));
    return formatos.get(zona);
  }

  function partes(fecha, zona) {
    return Object.fromEntries(formato(zona).formatToParts(fecha).filter(({ type }) => type !== 'literal').map(({ type, value }) => [type, Number(value)]));
  }

  function normaliza(iglesia) {
    const { id, name, lat, lng, timezone, status } = iglesia;
    if (!id || !name || !Number.isFinite(lat) || !Number.isFinite(lng) || (status && status !== 'active')) return null;
    if (!timezone) return null;
    try { formato(timezone); } catch { return null; }
    const servicios = (iglesia.services || []).filter((s) => s.kind === 'mass' && !s.heldAsWordCelebration && typeof s.rrule === 'string' && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(s.startTime));
    if (!servicios.length) return null;
    const enlace = /^https:\/\/ember\.dpgu\.me\//.test(iglesia.url || '') ? iglesia.url : `${WEB}/mass-times/`;
    return {
      id: `ember:${id}`, n: name, v: iglesia.city || '', d: iglesia.address || '', region: iglesia.region || '', la: lat, lo: lng,
      pais: iglesia.countryCode?.toLowerCase() || '', tel: iglesia.phoneE164 || '',
      web: (iglesia.links || []).find((a) => a.kind === 'website' && /^https?:\/\//i.test(a.url))?.url || '',
      catolica: true, horario: { zona: timezone, servicios }, enlaceEmber: enlace,
      fu: 'Ember', u: enlace, of: 0, c: String(iglesia.lastVerifiedAt || '').match(/^\d{4}-\d{2}-\d{2}/)?.[0] || '',
    };
  }

  function diasIndicados(valor) {
    return (Array.isArray(valor) ? valor : String(valor || '').split(',')).flatMap((texto) => {
      const m = /^(\d{4})-?(\d{2})-?(\d{2})/.exec(String(texto).trim());
      if (!m) return [];
      const y = Number(m[1]), mes = Number(m[2]), d = Number(m[3]);
      const dia = new Date(Date.UTC(y, mes - 1, d));
      return dia.getUTCMonth() === mes - 1 && dia.getUTCDate() === d ? [dia] : [];
    });
  }

  function fechas(servicio, desde, hasta) {
    try {
      const opciones = RRule.parseString(servicio.rrule);
      if (!FRECUENCIAS.has(opciones.freq)) return [];
      const inicio = opciones.dtstart;
      opciones.dtstart = inicio ? new Date(Date.UTC(inicio.getUTCFullYear(), inicio.getUTCMonth(), inicio.getUTCDate())) : desde;
      const citas = new RRuleSet();
      citas.rrule(new RRule(opciones));
      for (const dia of diasIndicados(servicio.exdate)) citas.exdate(dia);
      for (const dia of diasIndicados(servicio.rdate)) citas.rdate(dia);
      return citas.between(desde, hasta, true);
    } catch { return []; }
  }

  function calendario(horario, ahora) {
    const p = partes(ahora, horario.zona);
    const inicio = Date.UTC(p.year, p.month - 1, p.day), previo = semanas.get(horario);
    if (previo?.inicio === inicio) return previo.dias;
    const dias = Array.from({ length: 8 }, (_, i) => ({ dia: new Date(inicio + i * MILISEGUNDOS_DIA), horas: [] }));
    for (const servicio of horario.servicios) {
      for (const dia of fechas(servicio, dias[0].dia, dias.at(-1).dia)) {
        const i = Math.floor((dia.getTime() - inicio) / MILISEGUNDOS_DIA);
        if (dias[i] && !dias[i].horas.includes(servicio.startTime)) dias[i].horas.push(servicio.startTime);
      }
    }
    for (const d of dias) d.horas.sort();
    semanas.set(horario, { inicio, dias });
    return dias;
  }

  function diaCivil(ahora, zona) {
    const p = partes(ahora, zona);
    return new Date(Date.UTC(p.year, p.month - 1, p.day));
  }

  function instante(dia, hora, zona) {
    const [h, min] = hora.split(':').map(Number);
    const civil = dia.getTime() + (h * 60 + min) * 6e4;
    let t = civil;
    // Corrige el desfase del huso en la fecha de la misa, también tras un cambio de hora.
    for (let i = 0; i < 3; i++) {
      const p = partes(new Date(t), zona);
      const diferencia = civil - Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second);
      if (!diferencia) return new Date(t);
      t += diferencia;
    }
    return null;
  }

  function proxima(horario, ahora, margen) {
    for (const [i, { dia, horas }] of calendario(horario, ahora).entries()) {
      for (const h of horas) {
        const t = instante(dia, h, horario.zona);
        if (t && t - ahora >= margen * 6e4) return { t, h, i, dia: dia.getUTCDay() };
      }
    }
    return null;
  }

  return { urlCerca, urlNombre, normaliza, proxima, calendario, diaCivil, instante };
})();
if (typeof module !== 'undefined') module.exports = Ember;

;
// Lógica sin pantalla: calendario, horarios, distancias y mezcla de fuentes. Se prueba con pruebas/datos.mjs.
const Datos = (() => {
  const ember = typeof module === 'undefined' ? Ember : require('./ember.js');
  const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const dia0 = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()), suma = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const mmdd = (d) => String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  function pascua(a) { const g = a % 19, c = a / 100 | 0, h = (c - (c / 4 | 0) - ((8 * c + 13) / 25 | 0) + 19 * g + 15) % 30, i = h - (h / 28 | 0) * (1 - (h / 28 | 0) * (29 / (h + 1) | 0) * ((21 - g) / 11 | 0)), j = (a + (a / 4 | 0) + i + 2 - c + (c / 4 | 0)) % 7, l = i - j, m = 3 + ((l + 40) / 44 | 0); return new Date(a, m - 1, l + 28 - 31 * (m / 4 | 0)); }
  // Fiestas de precepto comunes en toda España y los días en que el horario suele cambiar.
  const PRECEPTO = { '01-01': 'Santa María, Madre de Dios', '01-06': 'la Epifanía', '08-15': 'la Asunción', '11-01': 'Todos los Santos', '12-08': 'la Inmaculada', '12-25': 'Navidad' };
  const precepto = (d) => PRECEPTO[mmdd(d)];
  function especial(d) {
    if (precepto(d)) return precepto(d); const m = mmdd(d); if (m === '12-24') return 'Nochebuena'; if (m === '12-31') return 'Nochevieja';
    const n = Math.round((dia0(d) - pascua(d.getFullYear())) / 864e5); return { '-7': 'Domingo de Ramos', '-3': 'Jueves Santo', '-2': 'Viernes Santo', '-1': 'Sábado Santo', 0: 'Domingo de Pascua' }[n] || (precepto(suma(d, 1)) ? 'víspera de ' + precepto(suma(d, 1)) : '');
  }
  const ultimoDomingo = (a, m) => { const d = new Date(a, m + 1, 0); return suma(d, -d.getDay()); };
  // tv vacío representa un horario que la fuente vincula al cambio de hora.
  function verano(p, d) { const a = d.getFullYear(), [x, y] = p.tv || []; const de = !x ? ultimoDomingo(a, 2) : x === 'pascua' ? suma(pascua(a), 1) : new Date(a, +x.slice(0, 2) - 1, +x.slice(3)), hasta = !y ? suma(ultimoDomingo(a, 9), -1) : new Date(a, +y.slice(0, 2) - 1, +y.slice(3)); return dia0(d) >= de && dia0(d) <= hasta; }
  function tabla(p, d) {
    if (p.mio) return p.mio;
    const coincidentes = p.inv && p.ver && !p.tv
      ? Object.fromEntries(Object.entries(p.inv).filter(([dia, horas]) => JSON.stringify(horas) === JSON.stringify(p.ver[dia]))) : null;
    const base = p.todo || coincidentes || (verano(p, d) ? p.ver : p.inv);
    const variante = p.variantes?.find(({ desde, hasta }) => desde <= mmdd(d) && mmdd(d) <= hasta);
    return variante ? { ...base, ...variante.horas } : base || null;
  }
  const tieneHoras = (p) => !!(p.todo || p.inv || p.ver || p.temporadas?.length || p.excepciones?.length || p.horario?.servicios?.length);
  const conHorario = (p) => !!(p.mio || tieneHoras(p) || fuentesHorario(p).some(tieneHoras));
  // null: la fuente no lo dice. []: ese día no hay misa.
  function misas(p, d) {
    const t = tabla(p, d); if (!t) return null;
    const w = d.getDay(), calendarioEspanol = p.pais === 'es' || (!p.pais && !p.mapa);
    const fiesta = calendarioEspanol && precepto(d), vispera = calendarioEspanol && precepto(suma(d, 1));
    let L = fiesta ? t.f ?? (p.mio ? t[0] : null) : vispera && w !== 0 ? t.v ?? (w === 6 || p.mio ? t[6] : null) : t[w];
    if (p.ps && !p.mio && w === 6 && d.getDate() <= 7) L = [...(L || []), p.ps];
    return L ? [...L].sort((a, b) => minutos(a) - minutos(b)) : null;
  }
  const minutos = (h) => { const [a, b] = h.split(':'); return a * 60 + +b; };
  const km = (a, b) => { const r = Math.PI / 180, x = Math.sin((b.la - a.la) * r / 2) ** 2 + Math.cos(a.la * r) * Math.cos(b.la * r) * Math.sin((b.lo - a.lo) * r / 2) ** 2; return 12742 * Math.asin(Math.sqrt(Math.min(1, x))); };
  // Aproximado: línea recta más un 30 %, a 4,5 km/h andando o 40 km/h en coche.
  const viaje = (k) => k <= 1.3 ? { min: Math.max(1, Math.round(k * 1.3 / 4.5 * 60)), pie: true } : { min: Math.round(3 + k * 1.3 / 40 * 60), pie: false };
  const horas = (s) => [...new Set([...String(s).matchAll(/(?<!\d)(\d{1,2})(?:\s*[:.hH]\s*(\d{2}))?(?!\d)/g)].filter((m) => +m[1] < 24 && +(m[2] || 0) < 60).map((m) => +m[1] + ':' + (m[2] || '00')))].sort((a, b) => minutos(a) - minutos(b));
  // Lee service_times de OpenStreetMap: «Mo-Fr 19:00; Su,PH 10:00,12:00». Si hay algo que no entiende, devuelve null y se enseña el texto tal cual.
  function osmHoras(s) {
    const N = { Su: 0, Mo: 1, Tu: 2, We: 3, Th: 4, Fr: 5, Sa: 6 }, t = {}; if (!s) return null;
    for (const r of s.split(/;/).map((x) => x.trim()).filter(Boolean)) {
      const m = r.match(/^((?:(?:Mo|Tu|We|Th|Fr|Sa|Su|PH)(?:-(?:Mo|Tu|We|Th|Fr|Sa|Su))?\s*,?\s*)*)((?:\d{1,2}:\d{2}(?:-\d{1,2}:\d{2}|\+)?\s*,?\s*)+|off)(?:"[^"]*")?$/); if (!m) return null;
      const hs = m[2].startsWith('off') ? [] : m[2].split(',').map((h) => h.trim().replace(/[-+].*$/, '').replace(/^0(\d)/, '$1')).filter(Boolean); if (hs.some((h) => !/^(?:[01]?\d|2[0-3]):[0-5]\d$/.test(h))) return null;
      const D = new Set(); for (const x of m[1].split(',').map((q) => q.trim()).filter(Boolean)) { if (x === 'PH') { D.add('f'); continue; } const [a, b] = x.split('-').map((q) => N[q]); if (a == null) return null; if (b == null) D.add(a); else for (let i = a; ; i = (i + 1) % 7) { D.add(i); if (i === b) break; } }
      if (!D.size) for (let i = 0; i < 7; i++) D.add(i); for (const k of D) t[k] = [...new Set([...(t[k] || []), ...hs])];
    }
    return Object.keys(t).length ? t : null;
  }
  const llano = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const COMUN = new Set('parroquia iglesia parroquial templo catolica catolico church parish catholic igreja paroquia de del da do das dos la las el los y e san sao santo santa santuario ermita capilla capela convento monasterio basilica catedral apostol martir nuestra nossa senora senhora ntra sra virgen'.split(' '));
  const claves = (s) => llano(s).split(/[^a-z0-9]+/).filter((x) => x && !COMUN.has(x));
  const CATOLICAS = new Set('catholic roman_catholic latin_catholic eastern_catholic greek_catholic byzantine_catholic ukrainian_greek_catholic ruthenian_catholic romanian_catholic slovak_greek_catholic hungarian_greek_catholic melkite melkite_catholic maronite chaldean chaldean_catholic syriac_catholic coptic_catholic armenian_catholic syro_malabar syro_malankara'.split(' '));
  const OTROS_NOMBRES = /\b(testigos de jehova|jehovah.s witness|evangelic[ao]|evangelical|adventista?|ortodox[ao]|orthodox|pentecostal|protestant[ea]?|iglesia bautista|igreja batista|baptist church|luteran[ao]|lutheran|anglican[ao]?|anglican church|metodista|methodist|presbiterian[ao]|presbyterian|catolica independiente|old catholic|independent catholic|viejo catolic[ao]s?|veterocatolic[ao]s?|iglesia catolica apostolica brasilena)\b/;
  const NOMBRE_CATOLICO = /\b(iglesia catolica|parroquia catolica|igreja catolica|paroquia catolica|catholic church|catholic parish|eglise catholique|chiesa cattolica|katholische kirche)\b/;
  const LOCALIDAD = (s) => llano(s || '').replace(/^\d{4,6}\s+/, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const SITIOS = ['municipality', 'city', 'town', 'village', 'hamlet', 'borough', 'city_district', 'suburb', 'quarter', 'neighbourhood', 'locality'];
  const ELEMENTOS_DE_TRANSITO = new Set(['bus_stop', 'stop_position', 'platform', 'crossing', 'traffic_signals', 'motorway_junction']);
  const EDIFICIOS_CULTO = new Set(['church', 'chapel', 'cathedral', 'basilica', 'monastery', 'mosque', 'synagogue', 'temple']);
  const categoria = (x) => x.category || x.class;
  const esTemploBuscado = (x) => x.type === 'place_of_worship' || x.extratags?.amenity === 'place_of_worship'
    || EDIFICIOS_CULTO.has(x.extratags?.building) || (['building', 'historic'].includes(categoria(x)) && EDIFICIOS_CULTO.has(x.type));

  function lugarBuscado(x) {
    const clase = categoria(x), a = x.address || {};
    if (esTemploBuscado(x) || ELEMENTOS_DE_TRANSITO.has(x.type) || ELEMENTOS_DE_TRANSITO.has(x.addresstype)) return null;
    if (clase && !['place', 'boundary', 'highway'].includes(clase) && !(clase === 'building' && a.house_number)) return null;
    const la = Number(x.lat), lo = Number(x.lon);
    if (!Number.isFinite(la) || !Number.isFinite(lo)) return null;
    const esLugar = SITIOS.includes(x.addresstype);
    const n = esLugar ? x.name || a[x.addresstype] : a.city || a.town || a.village || a.hamlet || a.municipality || a.borough || a.suburb;
    if (!n) return null;
    const forma = esLugar && ['Polygon', 'MultiPolygon'].includes(x.geojson?.type) ? x.geojson : null;
    let alcance = 12;
    if (forma && x.boundingbox?.length === 4) {
      const [sur, norte, oeste, este] = x.boundingbox.map(Number);
      alcance = Math.min(50, Math.max(5, Math.ceil(Math.max(km({ la, lo }, { la: sur, lo: oeste }), km({ la, lo }, { la: sur, lo: este }), km({ la, lo }, { la: norte, lo: oeste }), km({ la, lo }, { la: norte, lo: este })) + 1)));
    }
    return { la, lo, n, pais: a.country_code || '', forma, alcance, esLocalidad: esLugar, clave: `${x.osm_type || ''}:${x.osm_id || x.place_id || ''}:${LOCALIDAD(n)}` };
  }

  // El directorio busca el nombre del templo. Una localidad reconocida al final
  // de la consulta sirve para acotar coincidencias, incluso si el mapa dio una parada.
  function separaLocalidad(consulta, resultados) {
    const palabras = [...consulta.matchAll(/[\p{L}\p{N}]+/gu)];
    const coincidencias = [];
    for (const resultado of resultados) {
      const a = resultado.address || {};
      for (const n of [a.city, a.town, a.village, a.hamlet, a.municipality]) {
        if (!n) continue;
        const sufijos = [n, ...(a.country ? [`${n} ${a.country}`] : [])];
        for (const sufijo of sufijos) {
          const partes = LOCALIDAD(sufijo).split(' '), inicio = palabras.length - partes.length;
          if (inicio <= 0 || !partes.every((parte, i) => parte === llano(palabras[inicio + i][0]))) continue;
          coincidencias.push({ n, pais: a.country_code || '', inicio });
        }
      }
    }
    coincidencias.sort((a, b) => a.inicio - b.inicio);
    const primera = coincidencias[0];
    if (!primera) return null;
    const paises = new Set(coincidencias.filter(c => c.inicio === primera.inicio && c.pais).map(c => c.pais));
    const nombre = consulta.slice(0, palabras[primera.inicio].index).replace(/[\s,;]+$/, '');
    return nombre ? { nombre, localidad: { n: primera.n, pais: paises.size === 1 ? [...paises][0] : '' } } : null;
  }

  function referenciaTemplo(x) {
    if (!esTemploBuscado(x) || !['node', 'way', 'relation'].includes(x.osm_type)) return null;
    const id = Number(x.osm_id), lat = Number(x.lat), lon = Number(x.lon);
    const nombre = x.name || x.namedetails?.name || x.display_name?.split(',')[0];
    if (!Number.isSafeInteger(id) || id < 1 || !Number.isFinite(lat) || Math.abs(lat) > 90 || !Number.isFinite(lon) || Math.abs(lon) > 180 || !nombre) return null;
    const a = x.address || {};
    const tags = { ...x.extratags, name: nombre };
    if (x.type === 'place_of_worship') tags.amenity = x.type;
    for (const [k, v] of Object.entries({ ...a, country: a.country_code, street: a.road || a.pedestrian || a.square, housenumber: a.house_number, province: a.province || a.state || a.county })) {
      if (v && (SITIOS.includes(k) || ['street', 'housenumber', 'postcode', 'country', 'province'].includes(k))) tags[`addr:${k}`] ||= v;
    }
    return { type: x.osm_type, id, lat, lon, tags };
  }

  function enAnillo(p, anillo) {
    let dentro = false;
    for (let i = 0, j = anillo.length - 1; i < anillo.length; j = i++) {
      const [a, b] = anillo[i], [c, d] = anillo[j];
      if (p.lo >= Math.min(a, c) && p.lo <= Math.max(a, c) && p.la >= Math.min(b, d) && p.la <= Math.max(b, d) && Math.abs((p.lo - a) * (d - b) - (p.la - b) * (c - a)) < 1e-10) return true;
      if ((b > p.la) !== (d > p.la) && p.lo < (c - a) * (p.la - b) / (d - b) + a) dentro = !dentro;
    }
    return dentro;
  }

  function enLocalidad(p, lugar) {
    if (lugar.gps || !lugar.n) return true;
    if (lugar.pais && p.pais && llano(lugar.pais) !== llano(p.pais)) return false;
    if (lugar.forma) {
      const { type, coordinates } = lugar.forma;
      const poligonos = type === 'Polygon' ? [coordinates] : coordinates;
      return poligonos.some(([perimetro, ...huecos]) => perimetro?.length > 2 && enAnillo(p, perimetro) && !huecos.some((anillo) => enAnillo(p, anillo)));
    }
    return [p.v, ...(p.localidades || [])].some((nombre) => LOCALIDAD(nombre) === LOCALIDAD(lugar.n));
  }

  const titularParroquial = (s) => LOCALIDAD(s).replace(/^(?:iglesia(?: parroquial)?|parroquia)(?: (?:de|del))? /, '');

  function mismoTemplo(p, q) {
    if (p.pais && q.pais && p.pais !== q.pais) return false;
    const distancia = km(p, q);
    if (distancia > 0.25) return false;
    if (llano(p.n) === llano(q.n)) return true;
    // Un directorio puede omitir «Iglesia de» y situar la entrada en otro punto del edificio.
    if (distancia <= 0.20 && Boolean(p.mapa) !== Boolean(q.mapa) && (!p.v || !q.v || LOCALIDAD(p.v) === LOCALIDAD(q.v))) {
      const titular = titularParroquial(p.n);
      if (titular.includes(' ') && titular === titularParroquial(q.n)) return true;
    }
    const a = claves(p.n), b = claves(q.n), menor = a.length <= b.length ? a : b, mayor = menor === a ? b : a;
    return menor.length > 0 && menor.every((palabra) => mayor.includes(palabra)) && (menor.length > 1 || distancia <= 0.12);
  }

  function deOsm(e) {
    const g = e.tags || {}, la = e.lat ?? e.center?.lat, lo = e.lon ?? e.center?.lon, n = g['name:es'] || g.name;
    if (!Number.isFinite(la) || !Number.isFinite(lo) || !n || OTROS_NOMBRES.test(llano(`${n} ${g.name || ''}`)) || (g.religion && g.religion !== 'christian')) return null;
    const denominaciones = llano(g.denomination || '').split(/[;,]/).map((s) => s.trim().replace(/[- ]/g, '_')).filter(Boolean);
    const catolica = denominaciones.length ? denominaciones.every((d) => CATOLICAS.has(d)) : NOMBRE_CATOLICO.test(llano(`${n} ${g.name || ''}`));
    if (!catolica && denominaciones.length) return null;
    const localidades = SITIOS.map((clave) => g[`addr:${clave}`]).filter(Boolean);
    const v = g['addr:city'] || g['addr:town'] || g['addr:village'] || g['addr:municipality'] || localidades[0] || '';
    const pais = /^[a-z]{2}$/i.test(g['addr:country'] || '') ? llano(g['addr:country']) : '';
    const calle = [g['addr:street'], g['addr:housenumber']].filter(Boolean).join(', ');
    const st = g.mass_times || g.service_times || g['service_times:es'], web = g['contact:website'] || g.website || g.url || '';
    const t = st && !/\b(confesi[oó]n|confession|adoraci[oó]n|adoration|rosario|rosary|vespers|open)\b/i.test(st) ? osmHoras(st) : null;
    return { id: e.type[0] + e.id, n, v, localidades, pais, region: g['addr:province'] || g['addr:state'] || '', d: calle ? [calle, [g['addr:postcode'], v].filter(Boolean).join(' ')].filter(Boolean).join(', ') : '', la, lo, tel: (g['contact:phone'] || g.phone || g['contact:mobile'] || '').split(';')[0].trim(), web: /^https?:\/\//i.test(web) ? web : /^www\./i.test(web) ? 'https://' + web : '', ...(t ? { todo: t, fu: 'OpenStreetMap', u: `https://www.openstreetmap.org/${e.type}/${e.id}`, c: g[`check_date:${g.mass_times ? 'mass_times' : 'service_times'}`] || '', clase: 'mapa' } : {}), catolica, mapa: true };
  }
  const identificadores = (p) => [p.id, ...(p.alias || [])];
  const mismoId = (p, q) => identificadores(p).some((id) => q.id === id || q.alias?.includes(id));
  const camposHorario = ['todo', 'inv', 'ver', 'tv', 'ps', 'variantes', 'horario', 'temporadas', 'excepciones', 'fu', 'u', 'c', 'clase', 'consultada', 'parciales'];
  function fuentesHorario(p) {
    if (p.fuentesHorario) return p.fuentesHorario;
    return [p, ...(p.alternativas || [])].filter(f => f.u && tieneHoras(f)).map(f =>
      Object.fromEntries(camposHorario.filter(k => f[k] !== undefined).map(k => [k, f[k]])));
  }

  function incorporaTemplo(q, p) {
    const alias = [...new Set([...identificadores(q), ...identificadores(p)])].filter((id) => id !== q.id);
    if (alias.length) q.alias = alias;
    for (const campo of ['d', 'tel', 'web', 'v', 'pais', 'region', 'enlaceEmber', 'webOficial']) q[campo] ||= p[campo];
    const observadas = new Map();
    for (const f of [...fuentesHorario(q), ...fuentesHorario(p)]) {
      const anterior = observadas.get(f.u);
      if (!anterior || (f.consultada || f.c || '') >= (anterior.consultada || anterior.c || '')) observadas.set(f.u, f);
    }
    q.fuentesHorario = [...observadas.values()];
    return q;
  }

  function completaTemplo(p, candidatas) {
    const catolicas = candidatas.filter((q) => q.catolica);
    const directas = catolicas.filter((q) => mismoId(p, q));
    if (directas.length) return directas.reduce((templo, dato) => incorporaTemplo(templo, dato), { ...p });
    const similares = catolicas.filter((q) => mismoTemplo(p, q));
    return similares.length === 1 ? incorporaTemplo({ ...p }, similares[0]) : p;
  }

  // El mapa sin denominación solo enriquece una iglesia identificada por otra fuente.
  function mezclaTemplos(mapa, externas) {
    const resultado = [];
    const situadas = new Set();
    const directorio = externas.filter((p) => p.catolica && !OTROS_NOMBRES.test(llano(p.n)));
    for (const p of [...mapa.filter((m) => m.catolica), ...directorio, ...mapa.filter((m) => !m.catolica)]) {
      const similares = resultado.filter((r) => mismoTemplo(r, p));
      const q = resultado.find((r) => mismoId(r, p)) || (similares.length === 1 ? similares[0] : null);
      if (!q) { if (p.catolica) resultado.push({ ...p }); continue; }
      if (p.mapa && !q.mapa && !situadas.has(q)) {
        q.la = p.la; q.lo = p.lo;
        situadas.add(q);
      }
      incorporaTemplo(q, p);
    }
    return resultado;
  }
  function une(osm, aqui, radio, externas = []) {
    const cerca = (p) => km(p, aqui) <= radio + 0.3 && enLocalidad(p, aqui);
    return mezclaTemplos(osm.map(deOsm).filter((p) => p && cerca(p)), externas.filter(cerca));
  }

  function iglesiasPorNombre(consulta, osm, externas, localidad) {
    const palabras = (s) => LOCALIDAD(s).split(' ').filter((x) => x && !COMUN.has(x));
    const buscadas = palabras(consulta);
    const coincide = (p) => {
      const nombre = palabras(p.n), direccion = palabras([p.v, p.d, p.region, ...(p.localidades || [])].filter(Boolean).join(' '));
      if (localidad && !enLocalidad(p, localidad)) return false;
      return buscadas.some((x) => nombre.includes(x)) && buscadas.every((x) => nombre.includes(x) || direccion.includes(x));
    };
    const mapa = osm.filter((e) => e.tags.amenity === 'place_of_worship').map(deOsm).filter(Boolean);
    const horarios = externas.filter((p) => p.catolica && coincide(p) && !OTROS_NOMBRES.test(llano(p.n)));
    const relevantes = mapa.filter((p) => coincide(p) ||
      horarios.some((q) => mismoId(p, q) || mismoTemplo(p, q)));
    return mezclaTemplos(relevantes, horarios);
  }
  return { DIAS, pascua, precepto, especial, verano, tabla, conHorario, tieneHoras, misas, km, viaje, horas, osmHoras, une, suma, llano, minutos, lugarBuscado, separaLocalidad, enLocalidad, referenciaTemplo, iglesiasPorNombre, completaTemplo, deOsm, fuentesHorario };
})();
if (typeof module !== 'undefined') module.exports = Datos;

;
/* Resuelve cada fecha civil en el huso de la iglesia. Las fuentes conservan sus propios horarios. */
const Horarios = (() => {
  const D = typeof module === 'undefined' ? Datos : require('./datos.js');
  const calendario = typeof module === 'undefined' ? Ember : require('./ember.js');
  const huso = typeof module === 'undefined' ? tzlookup : require('./vendor/tz-lookup.js');
  const DIA = 864e5;
  const PESO = { parroquia: 60, diocesis: 60, web: 43, directorio: 36, mapa: 12 };
  const minutosISO = (dia) => dia.toISOString().slice(0, 10);
  const local = (dia) => new Date(dia.getUTCFullYear(), dia.getUTCMonth(), dia.getUTCDate(), 12);

  function zona(p) {
    for (const z of [p.horario?.zona, ...D.fuentesHorario(p).map(x => x.horario?.zona)]) {
      if (z) return z;
    }
    try { return huso(p.la, p.lo); } catch { return ''; }
  }

  function categoria(f) {
    if (f.clase) return f.clase;
    if (f.fu === 'Ember') return 'directorio';
    if (f.fu === 'OpenStreetMap') return 'mapa';
    return '';
  }

  // Una fecha de consulta acredita la lectura. La fecha c procede del editor del horario.
  function antiguedad(f, ahora) {
    if (!/^\d{4}-\d{2}(?:-\d{2})?$/.test(f.c || '')) return null;
    const iso = f.c.length === 7 ? f.c + '-01' : f.c;
    const t = Date.parse(iso);
    if (!Number.isFinite(t) || minutosISO(new Date(t)) !== iso || t > ahora.getTime() + DIA) return null;
    return Math.max(0, Math.floor((ahora - t) / DIA));
  }

  function horasValidas(horas) {
    if (!Array.isArray(horas)) return null;
    const validas = horas.filter(h => /^(?:[01]?\d|2[0-3]):[0-5]\d$/.test(h)).map(h => h.padStart(5, '0'));
    if (validas.length !== horas.length) return null;
    return [...new Set(validas)].sort();
  }

  function dentro(dia, tramo) {
    if (tramo.tipo === 'todo') return true;
    if (tramo.tipo === 'cambio-hora') return D.verano({ tv: [] }, local(dia)) === (tramo.estacion === 'verano');
    if (tramo.tipo === 'pascua') return D.verano({ tv: ['pascua', '09-30'] }, local(dia)) === (tramo.estacion === 'verano');
    if (!tramo.desde || !tramo.hasta) return false;
    const md = minutosISO(dia).slice(5);
    return tramo.desde <= tramo.hasta ? tramo.desde <= md && md <= tramo.hasta : tramo.desde <= md || md <= tramo.hasta;
  }

  function semanal(tramo, dia, p, especial) {
    const d = local(dia), w = d.getDay(), h = tramo.horas;
    if (!h) return null;
    let clave = w;
    if (especial && !D.precepto(d) && !String(especial).startsWith('víspera de ')) return null;
    if (p.pais === 'es' && D.precepto(d)) clave = 'f';
    else if (p.pais === 'es' && w !== 0 && D.precepto(D.suma(d, 1))) clave = 'v';
    const horas = horasValidas(h[clave]);
    return horas?.length || (horas && tramo.cierres?.includes(String(clave)))
      ? { horas, parcial: Boolean(tramo.parciales?.includes(String(clave))), concreta: clave === 'f' || clave === 'v' || tramo.tipo !== 'todo' }
      : null;
  }

  function horasDe(f, dia, p, ahora, especial) {
    const iso = minutosISO(dia);
    const excepcion = f.excepciones?.find(e => e.fecha === iso);
    if (excepcion) {
      const horas = horasValidas(excepcion.horas);
      if (horas?.length || (horas && excepcion.cancelada)) return { horas, exacta: true, concreta: true };
    }
    if (f.horario) {
      const diaR = calendario.calendario(f.horario, ahora).find(d => +d.dia === +dia);
      const marcas = /(?:^|[,\s])(?:(\d{4})(\d{2})(\d{2})|(\d{4}-\d{2}-\d{2}))(?=$|[,\sT])/g;
      const citaEspecial = (texto) => [...String(texto || '').matchAll(marcas)].some(m => (m[4] || `${m[1]}-${m[2]}-${m[3]}`) === iso);
      const exacta = f.horario.servicios.some(s => citaEspecial(s.rdate) || citaEspecial(s.exdate));
      // El directorio puede publicar solo algunos servicios. Un día vacío ordinario no es un cierre.
      if ((especial && !exacta) || !diaR || (!diaR.horas.length && !exacta)) return null;
      return { horas: horasValidas(diaR.horas), exacta, concreta: exacta };
    }
    if (f.temporadas?.length) {
      const tramos = f.temporadas.filter(t => dentro(dia, t));
      return tramos.length === 1 ? semanal(tramos[0], dia, p, especial) : null;
    }
    if (especial && categoria(f) === 'mapa') return null;
    const h = D.tabla(f, local(dia));
    return semanal({ tipo: 'todo', horas: h }, dia, p, especial);
  }

  function candidato(f, dia, p, ahora, especial) {
    const clase = categoria(f), base = PESO[clase];
    if (!base) return null;
    const revisada = Date.parse(f.consultada || '');
    // Los datos obtenidos automáticamente de webs oficiales dejan de participar si falla su renovación.
    if (Number.isFinite(revisada) && (ahora - revisada > 3 * DIA || revisada - ahora > DIA)) return null;
    const horario = horasDe(f, dia, p, ahora, especial);
    if (!horario?.horas) return null;
    const edad = antiguedad(f, ahora);
    const oficial = clase === 'parroquia' || clase === 'diocesis';
    const reciente = edad === null ? 0 : edad <= 45 ? 23 : edad <= 180 ? 14 : edad <= 365 ? 5 : -30;
    const peso = base + reciente + (horario.exacta ? (oficial ? 55 : 24) : horario.concreta ? 5 : 0) - (horario.parcial ? 9 : 0);
    return { ...horario, fuente: f, clase, oficial, edad, peso, firma: horario.horas.join('/') };
  }

  function decide(candidatos) {
    if (!candidatos.length) return { horas: null, estado: 'desconocido', fuentes: [] };
    const orden = [...candidatos].sort((a, b) => b.peso - a.peso || String(a.fuente.u).localeCompare(String(b.fuente.u)));
    const primero = orden[0];
    const cercanos = orden.filter(c => c.peso >= Math.max(42, primero.peso - 15) && c.clase !== 'mapa');
    const divergen = cercanos.filter(c => c.firma !== primero.firma &&
      !(c.parcial && c.horas.every(h => primero.horas.includes(h))));
    if (divergen.length) {
      const comunes = primero.horas.filter(h => divergen.every(c => c.horas.includes(h)));
      return { horas: comunes.length ? comunes : null, estado: 'discrepa', fuentes: [primero, ...divergen], otras: orden };
    }
    const estado = (primero.oficial && (primero.edad === null || primero.edad <= 365) ||
      primero.clase === 'directorio' && primero.edad !== null && primero.edad <= 45) && !primero.parcial
      ? 'publicado' : 'orientativo';
    return { horas: primero.horas, estado, fuentes: [primero], otras: orden };
  }

  function analiza(p, ahora = new Date()) {
    const z = zona(p);
    if (!z) return { zona: '', dias: [] };
    const inicio = +calendario.diaCivil(ahora, z), registros = D.fuentesHorario(p);
    const dias = Array.from({ length: 8 }, (_, i) => {
      const dia = new Date(inicio + i * DIA), d = local(dia);
      if (p.mio) return { dia, horas: horasValidas(D.misas(p, d)), estado: 'personal', fuentes: [] };
      const especial = p.pais === 'es' ? D.especial(d) : '';
      const candidatas = registros.map(f => candidato(f, dia, p, ahora, especial)).filter(Boolean);
      return { dia, ...decide(candidatas) };
    });
    return { zona: z, dias };
  }

  function proxima({ zona: z, dias }, ahora, margen = 0) {
    let hueco = false;
    for (const [i, decision] of dias.entries()) {
      if (!decision.horas || decision.estado === 'discrepa') hueco = true;
      for (const h of decision.horas || []) {
        const t = calendario.instante(decision.dia, h, z);
        if (t && t - ahora >= margen * 6e4) return { ...decision, t, h, i, dia: decision.dia.getUTCDay(), hueco };
      }
    }
    return null;
  }

  return { analiza, proxima, zona };
})();
if (typeof module !== 'undefined') module.exports = Horarios;

;
/* Lee fuentes públicas. Los resultados se vinculan por identidad y localidad de la iglesia. */
const Fuentes = (() => {
  const D = typeof module === 'undefined' ? Datos : require('./datos.js');
  const DIA = 864e5;
  const TOLEDO = 'https://www.architoledo.org/vicarias/vicaria-la-sagra/';
  const LECTURA_TOLEDO = 'https://raw.githubusercontent.com/Antonio-Guillen-Peche/misas-cerca/main/fuentes/toledo.json';
  const MESES = 'enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre'.split(' ');
  const cache = new Map();
  const clave = (s) => D.llano(s || '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  const nombre = (s) => clave(s).replace(/^(?:(?:iglesia|parroquia|santuario|ermita|capilla|basilica|catedral) (?:de |del )?)+/, '')
    .replace(/\bntra sra\b|\bn sra\b/g, 'nuestra senora');

  function urlPublica(valor) {
    try {
      const u = new URL(valor);
      return u.protocol === 'https:' && !u.username && !u.password && !u.port &&
        /^(?:[a-z0-9-]+\.)+[a-z]{2,}$/i.test(u.hostname) &&
        !/\.(?:local|internal|test|localhost)$/i.test(u.hostname) ? u : null;
    } catch { return null; }
  }

  async function json(url) {
    const aborta = new AbortController(), limite = setTimeout(() => aborta.abort(), 5200);
    try {
      const r = await fetch(url, { signal: aborta.signal, redirect: 'error', credentials: 'omit',
        cache: 'no-cache', referrerPolicy: 'no-referrer' });
      if (!r.ok) throw new Error('Fuente no disponible');
      // Evita aceptar una página intermedia como si fuera el horario.
      if (!/\b(?:json|plain)\b/i.test(r.headers.get('content-type') || '')) throw new Error('Formato inesperado');
      const body = await r.text();
      if (body.length > 1500000) throw new Error('Fuente demasiado grande');
      return JSON.parse(body);
    } finally { clearTimeout(limite); }
  }

  function reutiliza(id, lee, vida = 12 * 60e3) {
    const ahora = Date.now(), previa = cache.get(id);
    if (previa && previa.hasta > ahora) return previa.valor;
    if (cache.size >= 45) cache.delete(cache.keys().next().value);
    const entrada = { hasta: ahora + vida };
    entrada.valor = Promise.resolve().then(lee).catch(e => {
      entrada.hasta = Date.now() + 30e3;
      throw e;
    });
    cache.set(id, entrada);
    return entrada.valor;
  }

  function fechaMes(dia, mes) {
    const m = MESES.indexOf(mes), n = Number(dia);
    if (m < 0 || !Number.isInteger(n) || n < 1 || n > new Date(Date.UTC(2024, m + 1, 0)).getUTCDate()) return null;
    return String(m + 1).padStart(2, '0') + '-' + String(n).padStart(2, '0');
  }

  function periodo(estacion, condiciones = '') {
    const t = clave(condiciones);
    if (t.includes('cambio de hora')) return { tipo: 'cambio-hora', estacion };
    if ((estacion === 'invierno' && /\b0?1 de octubre\b/.test(t) && t.includes('finalizar semana santa')) ||
        (estacion === 'verano' && t.includes('despues de semana santa') && t.includes('30 de septiembre'))) {
      return { tipo: 'pascua', estacion };
    }
    const fechas = [...t.matchAll(/\b(\d{1,2})\s+de\s+([a-z]+)\b/g)].map(([, d, m]) => fechaMes(d, m));
    if (fechas.length === 2 && fechas.every(Boolean) && !/primer|segundo|antes|excepto|cambio|festiv|segun/.test(t)) {
      return { tipo: 'rango', estacion, desde: fechas[0], hasta: fechas[1] };
    }
    return null;
  }

  function dias(etiqueta) {
    const t = clave(etiqueta);
    if (/\bexcepto\b|durante|\bsolo\b|\bprimer\b|calendario/.test(t)) return [];
    if (/^domingos?(?: y (?:precepto|festivos?))?$/.test(t)) return t.includes(' y ') ? ['0', 'f'] : ['0'];
    if (/^laborables(?: y visperas)?$/.test(t)) return t.includes(' y ') ? ['1', '2', '3', '4', '5', '6', 'v'] : ['1', '2', '3', '4', '5'];
    if (/^(?:de )?lunes a viernes$/.test(t)) return ['1', '2', '3', '4', '5'];
    if (/^(?:de )?lunes a sabados?$/.test(t)) return ['1', '2', '3', '4', '5', '6'];
    if (/^sabados? y visperas(?: de festivos?)?$/.test(t)) return ['6', 'v'];
    if (/^visperas(?: de festivos?)?$/.test(t)) return ['v'];
    if (/^festivos?$/.test(t)) return ['f'];
    const d = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado'].findIndex(x => x === t || x + 's' === t);
    return d >= 0 ? [String(d)] : [];
  }

  function horasDeTexto(texto) {
    const condicion = /\([^)]*\)|\[[^\]]*\]/g;
    const t = String(texto).trim().replace(/^[\s:–—-]+/, '');
    if (/^(?:sin misa|no hay misa)\.?$/i.test(t)) return { horas: [], cierre: true, parcial: false };
    const separadas = t.replace(condicion, m => m.replace(/[,|/]/g, ' ')).split(/\s*(?:[,/;]|\by\b(?=\s+\d))\s*/);
    const horas = [];
    let parcial = false;
    for (const parte of separadas) {
      const m = /^(?:a las\s+)?([01]?\d|2[0-3])[:.]([0-5]\d)\s*(?:h(?:oras?)?)?\.?$/i.exec(parte.trim());
      if (m) horas.push(m[1].padStart(2, '0') + ':' + m[2]);
      else if (parte.trim()) parcial = true;
    }
    return horas.length ? { horas: [...new Set(horas)].sort(), cierre: false, parcial } : null;
  }

  function nuevo(tramo) {
    return { ...tramo, horas: {}, parciales: [], cierres: [] };
  }

  function agrega(tramo, etiqueta, texto) {
    const entrada = horasDeTexto(texto), claves = dias(etiqueta);
    if (!entrada || !claves.length) return;
    for (const d of claves) {
      // Una regla posterior y más concreta puede precisar un solo día.
      tramo.horas[d] = entrada.horas;
      if (entrada.parcial && !tramo.parciales.includes(d)) tramo.parciales.push(d);
      if (entrada.cierre && !tramo.cierres.includes(d)) tramo.cierres.push(d);
    }
  }

  function leeDiocesis(lineas) {
    const tramos = [];
    let actual = nuevo({ tipo: 'todo' }), c = '';
    for (const l of lineas || []) {
      const fecha = /actualizad[oa]\s+(?:en\s+)?([a-zá]+)\s+de\s+(20\d{2})/i.exec(l);
      if (fecha) {
        const mes = fechaMes(1, D.llano(fecha[1]));
        if (mes) c = fecha[2] + '-' + mes.slice(0, 2);
        continue;
      }
      const cab = /^horario de (invierno|verano)\s*(?:\(([^)]*)\))?\s*:?\s*/i.exec(l);
      if (cab) {
        if (actual && Object.keys(actual.horas).length) tramos.push(actual);
        const p = periodo(cab[1].toLowerCase(), cab[2]);
        actual = p ? nuevo(p) : null;
      }
      if (!actual) continue;
      const cuerpo = cab ? l.slice(cab[0].length) : l;
      for (const fila of cuerpo.split('|')) {
        const m = /\b(?:[01]?\d|2[0-3])[:.][0-5]\d(?!\d)|\b(?:sin misa|no hay misa)\b/i.exec(fila);
        if (m) agrega(actual, fila.slice(0, m.index), fila.slice(m.index));
      }
    }
    if (actual && Object.keys(actual.horas).length) tramos.push(actual);
    return { temporadas: tramos, c };
  }

  async function directorio() {
    return reutiliza('toledo', async () => {
      let datos;
      try { datos = await json(LECTURA_TOLEDO); }
      catch { datos = await json('./fuentes/toledo.json'); }
      const revisada = Date.parse(datos.consultada);
      if (datos.version !== 1 || datos.fuente !== TOLEDO || !Number.isFinite(revisada) ||
          Date.now() - revisada > 3 * DIA || revisada - Date.now() > DIA || !Array.isArray(datos.templos) ||
          datos.templos.length < 70) throw new Error('Lectura del directorio caducada o incompleta');
      return datos;
    }, 22 * 60e3);
  }

  function esZona(p) {
    return (!p.pais || p.pais === 'es') && p.la >= 39.3 && p.la <= 40.55 && p.lo >= -5.55 && p.lo <= -2.55;
  }

  async function identificaLocalidad(consulta, lugares) {
    const texto = clave(consulta), opciones = lugares.filter(esZona);
    if (!opciones.length) return null;
    const datos = await directorio().catch(() => null);
    if (!datos) return null;
    const identificadas = opciones.filter(l => {
      const localidad = clave(l.n), sufijo = ' ' + localidad;
      if (!texto.endsWith(sufijo)) return false;
      const iglesia = nombre(texto.slice(0, -sufijo.length));
      return datos.templos.some(t => nombre(t.n) === iglesia && clave(t.v) === localidad);
    });
    return identificadas.length === 1 ? identificadas[0] : null;
  }

  function partido(p, oficial) {
    if (nombre(p.n) !== nombre(oficial.n)) return false;
    const sitio = urlPublica(p.web), sitioDiocesano = urlPublica(oficial.web);
    return [p.v, ...p.localidades || []].some(v => clave(v) === clave(oficial.v)) ||
      Boolean(sitio && sitioDiocesano && sitio.href === sitioDiocesano.href);
  }

  function fichaDiocesana(p, datos) {
    if (!datos || !esZona(p)) return p;
    const coincidencias = datos.templos.filter(t => partido(p, t));
    if (coincidencias.length !== 1) return p;
    const t = coincidencias[0];
    const web = urlPublica(t.web);
    const identificada = { ...p, catolica: true, pais: 'es', v: p.v || t.v, web: web?.href || p.web,
      webOficial: web?.origin || '', d: p.d || t.d };
    const horario = leeDiocesis(t.lineas);
    if (!horario.temporadas.length) return identificada;
    return D.completaTemplo(identificada, [{
      id: p.id, catolica: true, la: p.la, lo: p.lo, n: p.n, pais: 'es',
      fu: 'Archidiócesis de Toledo', u: TOLEDO, clase: 'diocesis', of: 1,
      consultada: datos.consultada, ...horario,
    }]);
  }

  function arbol(html) {
    const molde = document.createElement('template');
    molde.innerHTML = html;
    return molde.content;
  }

  function leeWeb(pagina, p) {
    const html = pagina.content?.rendered;
    if (!html || pagina.content.protected) return [];
    const raiz = arbol(html);
    const literal = ' ' + clave(raiz.textContent) + ' ';
    if (!p.webOficial && (!literal.includes(' ' + nombre(p.n) + ' ') || ![p.v, ...p.localidades || []].some(v => v && literal.includes(' ' + clave(v) + ' ')))) return [];
    let enMisas = false, tramo = null, estacion = '';
    const resultado = [];
    for (const el of raiz.querySelectorAll('h1,h2,h3,h4,.wpr-business-hours-item')) {
      if (/^H[1-4]$/.test(el.tagName)) {
        const t = clave(el.textContent);
        if (/^(?:horario(?:s)? de (?:las )?misas?|santa misa|horario de celebraciones eucaristicas)$/.test(t)) {
          enMisas = true;
          tramo = nuevo({ tipo: 'todo' });
          resultado.push(tramo);
        } else if (enMisas && /^(?:invierno|verano)$/.test(t)) {
          estacion = t;
          tramo = null;
        } else if (enMisas && estacion) {
          const r = periodo(estacion, t);
          if (r) {
            tramo = nuevo(r);
            resultado.push(tramo);
          } else if (/\b\d+\b/.test(t) || t.includes('semana santa')) tramo = null;
          else enMisas = false;
          estacion = '';
        } else if (enMisas && !/\bhorarios? de misa\b/.test(t)) enMisas = false;
      } else if (enMisas && tramo) {
        agrega(tramo, el.querySelector('.wpr-business-day')?.textContent || '', el.querySelector('.wpr-business-time')?.textContent || '');
      }
    }
    return resultado.filter(r => Object.keys(r.horas).length);
  }

  async function parroquia(p) {
    const web = urlPublica(p.web);
    if (!web || web.hostname.endsWith('ember.dpgu.me') || web.hostname.endsWith('facebook.com') || web.hostname === 'www.architoledo.org') return [];
    const api = web.origin + '/wp-json/wp/v2/pages';
    return reutiliza(`web:${p.id}:${web.origin}`, async () => {
      const paginas = await json(api + '?per_page=24&_fields=id,link,slug,title');
      if (!Array.isArray(paginas)) return [];
      const elegibles = paginas.filter(x => Number.isSafeInteger(x.id) && urlPublica(x.link)?.origin === web.origin);
      const horarios = elegibles.filter(x => /(?:^|[-_])(?:horario(?:s)?|misas?)(?:[-_]|$)/i.test(x.slug)).slice(0, 1);
      const inicio = elegibles.find(x => x.link === web.href) || elegibles.find(x => x.link === web.origin + '/');
      const candidatas = [...new Map([...horarios, inicio].filter(Boolean).map(x => [x.id, x])).values()];
      const versiones = await Promise.allSettled(candidatas.map(x => json(api + '/' + x.id + '?_fields=id,link,content')));
      return versiones.flatMap(x => {
        if (x.status !== 'fulfilled' || urlPublica(x.value.link)?.origin !== web.origin) return [];
        const temporadas = leeWeb(x.value, p);
        return temporadas.length ? [{
          id: p.id, n: p.n, la: p.la, lo: p.lo, catolica: true, pais: p.pais,
          fu: 'Web de la parroquia', u: x.value.link, clase: p.webOficial === web.origin ? 'parroquia' : 'web',
          consultada: new Date().toISOString(), temporadas,
        }] : [];
      });
    });
  }

  async function coteja(templos, maxWebs = 4) {
    let incompleta = false;
    const datos = templos.some(esZona) ? await directorio().catch(() => { incompleta = true; return null; }) : null;
    const encontrados = templos.map(p => fichaDiocesana(p, datos)).filter(p => p.catolica);
    const conWeb = encontrados.filter(p => p.web).slice(0, maxWebs);
    const webs = await Promise.allSettled(conWeb.map(parroquia));
    incompleta ||= webs.some((w, i) => w.status === 'rejected' && conWeb[i].webOficial);
    const horarios = webs.flatMap(w => w.status === 'fulfilled' ? w.value : []);
    return { templos: encontrados.map(p => D.completaTemplo(p, horarios)), incompleta };
  }

  return { coteja, identificaLocalidad, leeDiocesis, leeWeb, periodo, horasDeTexto };
})();
if (typeof module !== 'undefined') module.exports = Fuentes;

;
/* El mapa usa los resultados de la vista, incluidos los filtros ya aplicados. */
const MapaIglesias = (() => {
  let carga;
  const recursos = document.currentScript?.dataset || {};
  const encuadres = new Map();
  const zoomInicial = 16;
  const seTocan = (a, b) => a.left < b.right + 4 && a.right + 4 > b.left && a.top < b.bottom + 3 && a.bottom + 3 > b.top;

  function biblioteca() {
    if (!carga) {
      const enlace = document.createElement('link'), script = document.createElement('script');
      enlace.rel = 'stylesheet';
      enlace.href = recursos.leafletCss || 'vendor/leaflet/leaflet.css';
      enlace.integrity = recursos.leafletCssSri || '';
      script.src = recursos.leafletJs || 'vendor/leaflet/leaflet.js';
      script.integrity = recursos.leafletJsSri || '';
      const monta = (el) => new Promise((ok, error) => {
        el.onload = ok;
        el.onerror = error;
        document.head.append(el);
      });
      carga = Promise.all([monta(enlace), monta(script)]).then(() => window.L).catch(e => {
        enlace.remove(); script.remove();
        carga = null;
        throw e;
      });
    }
    return carga;
  }

  function monta(vista, selecciona) {
    let L, mapa, icono, base, cambio, datos, clave, centroAnterior, miPin, resaltada;
    let activo = true, ajustando = false, movido = false, cuadro = 0, esperaTeselas = 0;
    const registros = new Map(), q = s => vista.querySelector(s);
    const canvas = q('[data-lienzo]'), estado = q('[data-teselas-mapa]'), zoom = q('.mapa-zoom');
    const cerca = q('[data-acerca-mapa]'), lejos = q('[data-aleja-mapa]');
    const centrar = q('[data-centrar-mapa]'), reintentar = q('[data-reintentar-mapa]');

    function aviso(texto, puedeReintentar = false) {
      if (estado.textContent !== texto) estado.textContent = texto;
      estado.hidden = !texto;
      reintentar.hidden = !puedeReintentar;
      recolocaNombres();
    }

    function ordenaNombres() {
      cuadro = 0;
      if (!mapa || !canvas.isConnected) return;
      const limite = canvas.getBoundingClientRect();
      const cajas = [...vista.querySelectorAll('.mapa-zoom, .mapa-resumen, .mapa-acciones')]
        .map(nodo => nodo.getBoundingClientRect()).filter(caja => caja.width && caja.height);
      const pines = [...registros.values()];
      if (resaltada && registros.has(resaltada.p.id)) {
        pines.splice(pines.indexOf(resaltada), 1);
        pines.unshift(resaltada);
      }
      for (const registro of pines) {
        const etiqueta = registro.pin.getTooltip().getElement();
        if (!etiqueta) continue;
        const borde = etiqueta.getBoundingClientRect();
        const visible = registro === resaltada || (borde.left >= limite.left + 4 && borde.right <= limite.right - 4 &&
          borde.top >= limite.top + 4 && borde.bottom <= limite.bottom && !cajas.some(caja => seTocan(caja, borde)));
        etiqueta.classList.toggle('etiqueta-oculta', !visible);
        if (visible) cajas.push(borde);
      }
    }
    const recolocaNombres = () => { if (activo && !cuadro) cuadro = requestAnimationFrame(ordenaNombres); };

    function creaPin(p) {
      const nombre = document.createElement('span');
      nombre.textContent = p.n;
      const pin = L.marker([p.la, p.lo], { icon: icono, keyboard: true });
      const registro = { p, nombre, pin };
      const resalta = () => { resaltada = registro; recolocaNombres(); };
      const apaga = () => { if (resaltada === registro) { resaltada = null; recolocaNombres(); } };
      pin.bindTooltip(nombre, { direction: 'top', permanent: true, className: 'etiqueta-iglesia', opacity: 1 });
      pin.on('add', () => {
        const nodo = pin.getElement();
        nodo.setAttribute('aria-label', registro.p.n);
        nodo.setAttribute('aria-haspopup', 'dialog');
        nodo.addEventListener('focus', resalta);
        nodo.addEventListener('blur', apaga);
        nodo.addEventListener('keydown', e => {
          if (e.key !== 'Enter' && e.key !== ' ') return;
          e.preventDefault();
          e.stopPropagation();
          selecciona(registro.p);
        });
      });
      pin.on('mouseover', resalta).on('mouseout', apaga).on('click', () => selecciona(registro.p)).addTo(mapa);
      return registro;
    }

    function guardaEncuadre() {
      if (!movido || clave === undefined) return;
      if (encuadres.size >= 8) encuadres.delete(encuadres.keys().next().value);
      encuadres.set(clave, { centro: mapa.getCenter(), zoom: mapa.getZoom() });
    }

    function encuadra({ recordado, ajustarIglesias = false } = {}) {
      const { puntos, centro } = datos;
      ajustando = true;
      if (recordado) mapa.setView(recordado.centro, recordado.zoom, { animate: false });
      else if (puntos.length && (ajustarIglesias || !centro)) {
        const { x, y } = mapa.getSize(), margen = Math.min(98, x * .26);
        mapa.fitBounds(puntos.map(({ la, lo }) => [la, lo]), {
          paddingTopLeft: [margen, Math.min(96, y * .3)], paddingBottomRight: [margen, Math.min(72, y * .24)],
          maxZoom: zoomInicial, animate: false,
        });
      } else if (centro) mapa.setView([centro.la, centro.lo], zoomInicial, { animate: false });
      else mapa.setView([18, 0], 2, { animate: false });
      ajustando = false;
    }

    function dibuja() {
      const { puntos, centro, ubicacion } = datos;
      const ids = new Set(puntos.map(p => p.id));
      const zonaNueva = clave !== datos.clave;
      const cambioCentro = centro?.la !== centroAnterior?.la || centro?.lo !== centroAnterior?.lo;
      centroAnterior = centro;
      let cambioPuntos = puntos.length !== registros.size;
      for (const [id, registro] of registros) {
        if (ids.has(id)) continue;
        if (resaltada === registro) resaltada = null;
        registro.pin.remove();
        registros.delete(id);
        cambioPuntos = true;
      }
      for (const p of puntos) {
        const registro = registros.get(p.id);
        if (!registro) {
          registros.set(p.id, creaPin(p));
          cambioPuntos = true;
          continue;
        }
        if (p.la !== registro.p.la || p.lo !== registro.p.lo) {
          registro.pin.setLatLng([p.la, p.lo]);
          cambioPuntos = true;
        }
        if (p.n !== registro.p.n) {
          registro.nombre.textContent = p.n;
          registro.pin.getElement().setAttribute('aria-label', p.n);
          registro.pin.getTooltip().update();
        }
        registro.p = p;
      }
      if (ubicacion && !miPin) {
        miPin = L.circleMarker([ubicacion.la, ubicacion.lo], { radius: 7, color: '#fff',
          weight: 2, fillColor: '#006ac6', fillOpacity: 1, interactive: false }).addTo(mapa);
      } else if (ubicacion) miPin.setLatLng([ubicacion.la, ubicacion.lo]);
      else if (miPin) { miPin.remove(); miPin = null; }
      centrar.hidden = !puntos.length;
      if (zonaNueva) {
        guardaEncuadre();
        clave = datos.clave;
        const recordado = encuadres.get(clave);
        movido = !!recordado;
        encuadra({ recordado });
      } else if (!movido && (cambioCentro || (!centro && cambioPuntos))) encuadra();
      recolocaNombres();
    }

    const hayTeselas = () => !!canvas.querySelector('.leaflet-tile-loaded');
    const sinTeselas = () => aviso('No se ha cargado el fondo del mapa.', true);
    const revisaZoom = () => {
      cerca.disabled = mapa.getZoom() >= mapa.getMaxZoom();
      lejos.disabled = mapa.getZoom() <= mapa.getMinZoom();
    };
    cerca.onclick = () => mapa?.zoomIn();
    lejos.onclick = () => mapa?.zoomOut();
    centrar.onclick = () => { encuadra({ ajustarIglesias: true }); movido = true; recolocaNombres(); };
    reintentar.onclick = () => {
      aviso('Cargando mapa…');
      if (base) base.redraw();
      else prepara();
    };

    async function prepara() {
      try {
        L = await biblioteca();
        if (!activo || !canvas.isConnected) return;
        mapa = L.map(canvas, { minZoom: 2, maxZoom: 19, zoomControl: false, attributionControl: false,
          scrollWheelZoom: false, zoomAnimation: !matchMedia('(prefers-reduced-motion: reduce)').matches });
        L.control.attribution({ prefix: false }).addTo(mapa);
        base = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19, keepBuffer: 2,
          attribution: '© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>',
        });
        base.on('loading', () => {
          clearTimeout(esperaTeselas);
          esperaTeselas = setTimeout(() => { if (activo && !hayTeselas()) sinTeselas(); }, 9000);
        });
        base.on('tileload', () => { clearTimeout(esperaTeselas); if (estado.textContent) aviso(''); });
        base.on('load', () => { clearTimeout(esperaTeselas); if (!hayTeselas()) sinTeselas(); });
        base.addTo(mapa);
        icono = L.divIcon({ className: 'pin-iglesia', html: '<span aria-hidden="true"></span>',
          iconSize: [44, 44], iconAnchor: [22, 38], tooltipAnchor: [0, -34] });
        mapa.on('moveend zoomend', () => { if (!ajustando) movido = true; recolocaNombres(); });
        mapa.on('zoomend', revisaZoom);
        dibuja();
        revisaZoom();
        zoom.hidden = false;
        cambio = new ResizeObserver(() => {
          ajustando = true;
          mapa.invalidateSize({ animate: false, pan: true });
          ajustando = false;
          recolocaNombres();
        });
        cambio.observe(canvas);
        document.fonts?.ready.then(recolocaNombres);
      } catch {
        mapa?.remove();
        mapa = base = miPin = null;
        clave = centroAnterior = undefined;
        registros.clear();
        resaltada = null;
        zoom.hidden = centrar.hidden = true;
        if (activo) aviso('No se ha podido abrir el mapa.', true);
      }
    }
    prepara();

    return {
      actualiza(nuevos) { datos = nuevos; if (mapa) dibuja(); },
      destruye() {
        activo = false;
        clearTimeout(esperaTeselas);
        if (mapa) guardaEncuadre();
        cancelAnimationFrame(cuadro);
        cambio?.disconnect();
        mapa?.remove();
      },
    };
  }

  return { monta };
})();

;
// Barra de cristal: la gota se mueve como un muelle, se estira con la velocidad y se puede arrastrar con el dedo.
const Cristal = (() => {
  const nav = document.querySelector('.tabs'), quieto = matchMedia('(prefers-reduced-motion: reduce)');
  let gota, L = [], idx = 0, x = 0, w = 0, v = 0, meta = 0, alza = 0, metaAlza = 0, cuadro = 0, t0 = 0, dedo = null, alElegir = () => {};
  const mitad = (a) => a.offsetLeft + a.offsetWidth / 2;
  function pinta() {
    const e = Math.min(0.3, Math.abs(v) / 4800), k = 1 + alza * 0.13;
    gota.style.width = w + 'px';
    gota.style.transform = `translate3d(${x - w / 2}px,0,0) scale(${(k + e).toFixed(4)},${(k + alza * 0.05 - e * 0.55).toFixed(4)})`;
    gota.style.setProperty('--alza', alza.toFixed(3));
    const c = L.reduce((m, a, i) => (Math.abs(mitad(a) - x) < Math.abs(mitad(L[m]) - x) ? i : m), 0);
    L.forEach((a, i) => a.classList.toggle('bajo', i === c));
  }
  function paso(t) {
    // Pasos cortos y fijos: el muelle se porta igual a 60 que a 120 imágenes por segundo.
    let dt = Math.min(0.05, (t - t0) / 1000 || 0.016); t0 = t;
    for (; dt > 0; dt -= 0.004) { const h = Math.min(dt, 0.004), K = dedo?.arrastra ? 900 : 330, D = dedo?.arrastra ? 48 : 25; v += (K * (meta - x) - D * v) * h; x += v * h; alza += (metaAlza - alza) * Math.min(1, h * 17); }
    if (!dedo && Math.abs(meta - x) < 0.2 && Math.abs(v) < 4 && Math.abs(metaAlza - alza) < 0.01) { x = meta; v = 0; alza = metaAlza; cuadro = 0; pinta(); return; }
    pinta(); cuadro = requestAnimationFrame(paso);
  }
  const anda = () => { if (!cuadro) { t0 = performance.now(); cuadro = requestAnimationFrame(paso); } };
  function coloca() { if (!L.length || !nav.offsetWidth) return; w = L[0].offsetWidth; x = meta = mitad(L[idx]); v = 0; alza = metaAlza = 0; pinta(); }
  function a(i, seco) { L.forEach((b, j) => { b.classList.toggle('on', j === i); if (j === i) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); }); idx = i; if (seco || quieto.matches || !w || !nav.offsetWidth) return coloca(); meta = mitad(L[i]); anda(); }
  const donde = (e) => { const r = nav.getBoundingClientRect(); return (e.clientX - r.left) * nav.offsetWidth / r.width; };
  const cerca = (q) => L.reduce((m, b, i) => (Math.abs(mitad(b) - q) < Math.abs(mitad(L[m]) - q) ? i : m), 0);
  nav.addEventListener('pointerdown', (e) => { if (e.button || dedo) return; nav.setPointerCapture(e.pointerId); dedo = { id: e.pointerId, x0: donde(e), arrastra: false }; metaAlza = 1; nav.classList.add('tocada'); meta = mitad(L[cerca(dedo.x0)]); if (quieto.matches) return; anda(); });
  nav.addEventListener('pointermove', (e) => { if (e.pointerId !== dedo?.id) return; const q = donde(e); if (Math.abs(q - dedo.x0) > 7) dedo.arrastra = true; if (dedo.arrastra) meta = Math.max(mitad(L[0]) - 7, Math.min(mitad(L.at(-1)) + 7, q)); });
  const suelta = (e, vale) => { if (e.pointerId !== dedo?.id) return; const i = vale ? cerca(dedo.arrastra ? meta : dedo.x0) : idx; dedo = null; metaAlza = 0; nav.classList.remove('tocada'); a(i); if (vale) alElegir(i); };
  nav.addEventListener('pointerup', (e) => suelta(e, true)); nav.addEventListener('pointercancel', (e) => suelta(e, false));
  nav.addEventListener('click', (e) => { if (e.detail) e.preventDefault(); }); // con el teclado, el enlace funciona solo
  nav.addEventListener('dragstart', (e) => e.preventDefault()); nav.addEventListener('contextmenu', (e) => e.preventDefault());
  new ResizeObserver(() => { if (nav.offsetWidth && !dedo) coloca(); }).observe(nav);
  // Al bajar por una lista la barra se encoge; al subir, vuelve.
  let y0 = 0; addEventListener('scroll', () => { const y = Math.max(0, scrollY), fin = document.documentElement.scrollHeight - innerHeight; if (y < 24 || y < y0 - 5) nav.classList.remove('chica'); else if (y > y0 + 5 && y < fin + 2 && !dedo) nav.classList.add('chica'); y0 = y; }, { passive: true });
  document.addEventListener('touchstart', () => {}, { passive: true }); // Safari solo marca los botones pulsados si alguien escucha
  return {
    monta(enlaces, f) {
      nav.innerHTML = '<span class="gota" aria-hidden="true"></span>' + enlaces;
      gota = nav.firstChild;
      L = [...nav.querySelectorAll('a')];
      nav.style.gridTemplateColumns = `repeat(${L.length}, minmax(0, 1fr))`;
      alElegir = f;
    },
    a, grande() { nav.classList.remove('chica'); y0 = 0; },
  };
})();

;
(() => {
if (document.documentElement.hasAttribute('data-error-carga')) return;
const VERSION = '1.4.13', D = Datos, Hor = Horarios;
const $ = (s) => document.querySelector(s), raiz = document.documentElement, main = $('main');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
const lee = (k, d) => { try { return JSON.parse(localStorage.getItem('misas:' + k)) ?? d; } catch { return d; } };
const guarda = (k, v) => { try { localStorage.setItem('misas:' + k, JSON.stringify(v)); return true; } catch { return false; } };
const T = {
  cerca: 'M12 22s7-6.500 7-12.500A7 7 0 0 0 5 9.500C5 15.500 12 22 12 22zM14.500 9.500a2.500 2.500 0 1 1-5 0 2.500 2.500 0 0 1 5 0z', iglesia: 'M12 2v6M9.500 4.500h5M4 21V13l8-5 8 5v8zM10 21v-4a2 2 0 0 1 4 0v4',
  centrar: 'M12 3v3m0 12v3M3 12h3m12 0h3m-3 0a6 6 0 1 1-12 0 6 6 0 0 1 12 0zM12 12v.01',
  mas: 'M5 12h14M12 5v14', menos: 'M5 12h14',
  buscar: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-4.300-4.300', marca: 'M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z', rueda: 'M9 4l1-2h4l1 2 2 1 2-.7 2 2.800-.9 2 1 2 1.400.7v3l-2 .7-1 2 .3 2-3 1.700L15 20l-2 .8-.8 1.200H9l-1-2-2-1-1.600.1L2 16l1-2-1-2V9l2-.7 1-2-.2-2L7 3z M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
  atras: 'M15 18l-6-6 6-6', der: 'M9 18l6-6-6-6', cerrar: 'M6 6l12 12M6 18L18 6', visto: 'M4 13l5 5L20 6', actualizar: 'M3 11a9 9 0 0 1 16-5l2 3m0-6v6h-6m6 4a9 9 0 0 1-16 5l-2-3m0 6v-6h6', instalar: 'M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4',
  ruta: 'M12 2l10 10-10 10L2 12zM9 14v-2.500h6M13 9l2.500 2.500L13 14', tel: 'M21 16.500v3a2 2 0 0 1-2.200 2A18 18 0 0 1 2.500 5.200 2 2 0 0 1 4.500 3h3l1.700 4.500L7.300 9a14 14 0 0 0 7.700 7.700l1.500-1.900z', lapiz: 'M4 20h4L20 8l-4-4L4 16zM14 6l4 4', aviso: 'M12 3L2 20h20zM12 10v4M12 17v.1', info: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 11v5M12 8v.1', libro: 'M5 19a2 2 0 0 1 2-2h12V3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12M18 17v4', mapa: 'M9 4L3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14', web: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18', flecha: 'M4 12h16m-7-7 7 7-7 7',
};
const ico = (n, lleno) => `<svg viewBox="0 0 24 24" aria-hidden="true" class="ico${lleno ? ' lleno' : ''}"><path d="${T[n]}"/></svg>`, emi = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true" class="em-icono"><path d="${T[n]}"/></svg>`;
const SIMBOLO = '<svg class="simbolo" viewBox="-62 -50 124 100" aria-hidden="true"><path d="M-36 42V8L0-16 36 8V42ZM-9 42V26a9 9 0 0 1 18 0V42" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><path d="M0-46V-22M-9-37H9" fill="none" stroke="var(--gold)" stroke-width="8" stroke-linecap="round"/></svg>';
let aj = { fondo: 'auto', desenfoque: true, mapas: 'auto', orden: 'distancia', ...lee('ajustes', {}) };
const anterior = lee('busqueda', null) || { lugar: lee('lugar', null), radio: lee('radio', 0) };
function zonaGuardada(clave, gps) {
  const guardada = lee(clave, null) || (anterior.lugar && !!anterior.lugar.gps === gps ? anterior : {});
  const lugar = guardada.lugar && !!guardada.lugar.gps === gps ? guardada.lugar : null;
  return { clave, lugar, radio: guardada.radio || 5, consultada: guardada.consultada || 0,
    mapa: guardada.mapa || [], ember: guardada.ember || [], oficiales: guardada.oficiales || [], estado: '', fallo: '', turno: 0 };
}
const zonaCerca = zonaGuardada('busqueda:cerca', true), zonaLocal = zonaGuardada('busqueda:localidad', false);
const vigenciaZona = 5 * 60e3, margenZona = 0.35;
let ubicacion = null, solicitudGps = null, falloGps = '', muestraAvisoGps = false;
const origen = () => ubicacion && Date.now() - ubicacion.leida <= 300000 ? ubicacion : null;
const mismaZonaGps = (p) => p && zonaCerca.lugar && D.km(p, zonaCerca.lugar) <= margenZona;
const origenCerca = () => { const punto = origen(); return mismaZonaGps(punto) ? punto : null; };
const MISAL = '../MisalRomano/react/v2/'; // mismo servidor: se abre dentro de esta app
function sinHorarioAnterior(p) {
  if (!p.fija && (!p.of || p.clase)) return p;
  // El marcador es del usuario. Los horarios de la antigua edición se consultan de nuevo.
  const { fija, todo, inv, ver, tv, ps, variantes, horario, crudo, of, c, u, fu, nota, alternativas, fuentesHorario, ...ficha } = p;
  return ficha;
}
let guardadas = lee('guardadas', []).map(sinHorarioAnterior), mios = lee('mios', {});
guarda('guardadas', guardadas);

/* ---------- textos ---------- */
const dist = (k) => k < 0.95 ? `${Math.max(50, Math.round(k * 20) * 50)} m` : `${k.toFixed(k < 10 ? 1 : 0).replace('.', ',')} km`;
const cuando = (x) => x.i === 0 ? 'Hoy' : x.i === 1 ? 'Mañana' : D.DIAS[x.dia ?? x.t.getDay()];
const fecha = (s) => { const [a, m, d] = String(s).split('-'); return d ? `${+d}/${+m}/${a}` : s; };
const llega = (k) => { const v = D.viaje(k); return `unos ${v.min} min ${v.pie ? 'andando' : 'en coche'}`; };
const nTel = (p) => { const n = p.tel.replace(/[^\d+]/g, ''); return p.pais === 'es' && /^[6789]\d{8}$/.test(n) ? '+34' + n : n; };
function rutaA(p) {
  const destino = `${p.la},${p.lo}`;
  const punto = origen(), salida = punto && `${punto.la},${punto.lo}`;
  const apple = aj.mapas === 'apple' || (aj.mapas === 'auto' && /iPhone|iPad|Macintosh/.test(navigator.userAgent));
  const parametros = new URLSearchParams(apple ? { daddr: destino } : { api: 1, destination: destino });
  if (salida) parametros.set(apple ? 'saddr' : 'origin', salida);
  return `${apple ? 'https://maps.apple.com/' : 'https://www.google.com/maps/dir/'}?${parametros}`;
}
const enMapa = (p) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent([p.n, p.d || p.v || `${p.la},${p.lo}`].join(', '))}`;
const enRed = (p) => `https://www.google.com/search?q=${encodeURIComponent(`horario de misas ${p.n} ${p.v || p.d || (consulta.localidad ? zonaLocal.lugar?.n : '') || ''}`.trim())}`;

/* ---------- la lista ---------- */
const tieneId = (p, id) => p.id === id || p.alias?.includes(id);
const distanciaDesdeMi = (p, punto = origen()) => punto ? D.km(punto, p) : null;
const porDistancia = (a, b) => (a.k ?? Infinity) - (b.k ?? Infinity) || a.n.localeCompare(b.n, 'es');
const porHora = (a, b) => (a.x?.t.getTime() ?? Infinity) - (b.x?.t.getTime() ?? Infinity) || porDistancia(a, b);
const estimaViaje = (p) => p.k != null && p.k <= zonaCerca.radio + 0.3 && (origen()?.precision ?? Infinity) <= 1000;
function con(p) {
  const q = { ...p }, id = [p.id, ...(p.alias || [])].find((s) => mios[s]);
  if (id) { const m = mios[id]; if (m.t) q.mio = m.t; if (m.tel) q.tel = m.tel; q.cm = m.c; q.miId = id; }
  return q;
}
const consultasDeFicha = new Map();
const vigenciaFicha = 10 * 60e3;
const fichasRecientes = () => Array.from(consultasDeFicha.values())
  .filter(({ fecha }) => Date.now() - fecha < vigenciaFicha).map(({ templo }) => templo);
function templosEnZona(zona) {
  const centro = (zona === zonaCerca && origenCerca()) || zona.lugar;
  return centro ? D.une(zona.mapa, centro, zona.radio, [...zona.ember, ...zona.oficiales, ...fichasRecientes()]) : [];
}
const templosConocidos = () => [...templosEnZona(zonaCerca), ...templosEnZona(zonaLocal), ...fichasRecientes()];
function conHorarioVisible(p, ahora = new Date(), punto = origen(), paraCerca = false) {
  const q = con(p);
  q.k = distanciaDesdeMi(q, punto);
  q.calendario = Hor.analiza(q, ahora);
  q.x = Hor.proxima(q.calendario, ahora);
  q.y = paraCerca && estimaViaje(q) ? Hor.proxima(q.calendario, ahora, D.viaje(q.k).min) : q.x;
  q.discrepan = q.x?.estado === 'discrepa' || q.calendario.dias[0]?.estado === 'discrepa';
  return q;
}
function lista(zona = zonaCerca) {
  const ahora = new Date(), esCerca = zona === zonaCerca, punto = esCerca ? origenCerca() : origen();
  return templosEnZona(zona).map(p => conHorarioVisible(p, ahora, punto, esCerca))
    .sort(punto ? porDistancia : porHora).slice(0, 60);
}
function fichasGuardadas(resultados = lista()) {
  return guardadas.flatMap((g) => {
    const actual = resultados.find((p) => tieneId(p, g.id)) || fichasRecientes().find((p) => tieneId(p, g.id));
    if (!actual && !g.catolica) return [];
    return [con({ ...g, ...actual, id: g.id, catolica: true })];
  });
}
function buscaP(id) {
  if (ruta() === 'buscar' || mapaDeBusqueda()) return resultadosDeConsulta().find(p => tieneId(p, id));
  const resultados = lista();
  const p = resultados.find((x) => tieneId(x, id)) || fichasGuardadas(resultados).find((x) => tieneId(x, id));
  if (p) p.k = distanciaDesdeMi(p);
  return p;
}

function conLocalidad(p, l) {
  if (!l?.esLocalidad || !D.enLocalidad(p, l)) return p;
  return { ...p, pais: p.pais || l.pais, localidades: [...new Set([...(p.localidades || []), l.n])] };
}

/* ---------- mapa abierto: OpenStreetMap ---------- */
const SERVIDORES = ['https://overpass.openstreetmap.fr/api/interpreter', 'https://overpass-api.de/api/interpreter'];
async function pide(url, op = {}, seg = 18, c = new AbortController()) { const t = setTimeout(() => c.abort(), seg * 1000); try { const r = await fetch(url, { ...op, signal: c.signal }); if (!r.ok) throw new Error(r.status); return await r.json(); } finally { clearTimeout(t); } }
async function consultaOsm(q, segundos = 16, espera = 4000) {
  const C = [];
  // Si el primer servidor falla o se demora, se consulta también al segundo.
  const uno = async (s) => { const c = new AbortController(); C.push(c); const j = await pide(`${s}?${new URLSearchParams({ data: q })}`, {}, segundos, c); if (!Array.isArray(j.elements) || (j.remark && !j.elements.length)) throw new Error(j.remark || 'Respuesta de OpenStreetMap incompleta'); return j.elements; };
  const a = uno(SERVIDORES[0]), b = new Promise((s, n) => { let ya = false; const va = () => { if (!ya) { ya = true; uno(SERVIDORES[1]).then(s, n); } }, t = setTimeout(va, espera); a.then(() => { clearTimeout(t); ya = true; }, va); });
  try { return await Promise.any([a, b]); } finally { C.forEach((c) => c.abort()); }
}
function iglesias(l, r, segundos = 16) { // el sitio se manda redondeado a unos 100 m
  return consultaOsm(`[out:json][timeout:${segundos - 1}];nwr[amenity=place_of_worship][religion=christian](around:${r * 1000},${l.la.toFixed(3)},${l.lo.toFixed(3)});out center tags 400;`, segundos, Math.min(4000, segundos * 400));
}
async function horariosEmber(url, segundos) {
  const datos = await pide(url, {}, segundos);
  if (!Array.isArray(datos.churches)) throw new Error('Respuesta de horarios incompleta');
  return datos.churches.map(Ember.normaliza).filter(Boolean);
}
async function carga(zona, sitio, radioPedido) {
  const turno = ++zona.turno;
  const mismo = sitio.gps ? mismaZonaGps(sitio) : sitio.clave && sitio.clave === zona.lugar?.clave;
  zona.lugar = sitio;
  if (!mismo) { zona.mapa = []; zona.ember = []; zona.oficiales = []; zona.consultada = 0; }
  zona.estado = 'busca'; zona.fallo = ''; zona.radio = sitio.gps ? radioPedido || 5 : sitio.alcance || 12;
  const actualizaVista = () => {
    if (ruta() === 'mapa' || (zona === zonaCerca && ruta() === 'inicio' && !$('dialog[open]'))) pinta();
    else if (zona === zonaLocal && ruta() === 'buscar' && consulta.localidad) muestraConsulta();
  };
  actualizaVista();

  const fuentes = [
    { lee: (r) => iglesias(sitio, r), clave: 'mapa' },
    { lee: (r) => horariosEmber(Ember.urlCerca(sitio, r), 9), clave: 'ember' },
  ];
  let incompleta = false;
  const dentro = p => D.km(p, sitio) <= zona.radio + 0.3 && D.enLocalidad(p, sitio);
  for (;;) {
    const alcance = zona.radio;
    await Promise.all(fuentes.filter((f) => !f.error).map(async (f) => {
      try {
        const filas = await f.lee(alcance);
        if (turno !== zona.turno) return;
        zona[f.clave] = filas;
        actualizaVista();
      } catch { f.error = true; }
    }));
    if (turno !== zona.turno) return;
    const candidatos = [...D.une(zona.mapa, sitio, alcance, zona.ember), ...zona.mapa.map(D.deOsm).filter(p => p && !p.catolica && dentro(p))];
    const cotejo = await Fuentes.coteja(candidatos.map(p => conLocalidad(p, sitio)).sort((a, b) => D.km(a, sitio) - D.km(b, sitio)))
      .catch(() => ({ templos: zona.oficiales, incompleta: true }));
    if (turno !== zona.turno) return;
    zona.oficiales = cotejo.templos;
    incompleta = cotejo.incompleta;
    // Amplía la búsqueda automática si aún no hay iglesias católicas en la zona.
    if (!sitio.gps || radioPedido || alcance >= 25 || templosEnZona(zona).length || fuentes.every(f => f.error)) break;
    zona.radio = alcance === 5 ? 12 : 25;
  }
  if (navigator.onLine === false) zona.fallo = 'Estás sin conexión. Se muestran los datos disponibles en el dispositivo.';
  else if (incompleta || fuentes.some(f => f.error)) zona.fallo = 'La búsqueda está incompleta. Se muestran los resultados disponibles.';
  if (fuentes.some(f => !f.error)) {
    zona.consultada = Date.now();
    const { lugar, radio, mapa, ember, oficiales, consultada } = zona;
    guarda(zona.clave, { lugar, radio, mapa, ember, oficiales, consultada });
  }
  zona.estado = '';
  actualizaVista();
}
/* ---------- ubicación de partida ---------- */
function pideGps() {
  if (solicitudGps) return solicitudGps;
  falloGps = '';
  solicitudGps = new Promise((ok, error) => {
    if (!navigator.geolocation) return error(new Error('Ubicación no disponible'));
    navigator.geolocation.getCurrentPosition(({ coords }) => ok({ la: coords.latitude, lo: coords.longitude, precision: coords.accuracy, leida: Date.now() }),
      error, { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 });
  }).then((punto) => {
    ubicacion = punto;
    muestraAvisoGps = false;
    return punto;
  }, (e) => {
    ubicacion = null;
    if (!navigator.geolocation) falloGps = 'Este navegador no facilita tu ubicación.';
    else if (e.code === 1) falloGps = 'Permite el acceso a tu ubicación en los ajustes del navegador o del móvil.';
    else falloGps = 'No se ha podido obtener tu ubicación. Vuelve a intentarlo.';
    throw e;
  }).finally(() => { solicitudGps = null; });
  return solicitudGps;
}

async function permisoGps() {
  if (!navigator.geolocation) return false;
  try {
    const permiso = await navigator.permissions?.query({ name: 'geolocation' });
    if (permiso) return permiso.state === 'granted';
  } catch {}
  return Boolean(ubicacion);
}

function repintaDistancias() {
  if (ruta() === 'mapa' || ((ruta() === 'inicio' || ruta() === 'guardadas') && !$('dialog[open]'))) pinta();
  else if (ruta() === 'buscar' && !$('dialog[open]')) muestraConsulta();
}

async function actualizaOrigen({ solicitar = false, forzar = false } = {}) {
  const anterior = ubicacion;
  if (solicitar) muestraAvisoGps = true;
  if (!solicitar && !forzar && origen() && Date.now() - anterior.leida < 60000) return;
  if (!solicitar && !await permisoGps()) {
    if (anterior && ubicacion === anterior && !solicitudGps) {
      ubicacion = null;
      repintaDistancias();
    }
    return;
  }
  const lectura = pideGps();
  if (!origen()) repintaDistancias();
  await lectura.catch(() => {});
  repintaDistancias();
}

async function localiza(enFondo = false, alcance) {
  const zona = zonaCerca, turno = ++zona.turno;
  zona.estado = 'sitio'; zona.fallo = '';
  if (!enFondo) navega(ruta() === 'mapa' || location.hash === '#buscar/mapa' ? 'mapa' : 'inicio');
  else repintaDistancias();
  try {
    const punto = await pideGps();
    if (turno !== zona.turno) return;
    const reciente = Date.now() - zona.consultada < vigenciaZona;
    if (enFondo && mismaZonaGps(punto) && reciente) {
      zona.estado = '';
      return repintaDistancias();
    }
    await carga(zona, { la: punto.la, lo: punto.lo, n: '', gps: true }, alcance);
  } catch {
    if (turno === zona.turno) { zona.estado = ''; zona.fallo = falloGps || 'No se ha podido completar la búsqueda.'; }
  }
  repintaDistancias();
}

async function actualizaCerca(forzar = false) {
  if (!esVistaCerca() || zonaCerca.estado) return;
  const punto = origenCerca();
  if (!forzar && punto && Date.now() - punto.leida < 60000 && Date.now() - zonaCerca.consultada < vigenciaZona) return;
  const permitido = await permisoGps();
  if (!esVistaCerca() || zonaCerca.estado) return;
  if (permitido) return localiza(true);
  if (ubicacion && !solicitudGps) { ubicacion = null; repintaDistancias(); }
}
/* ---------- búsqueda por nombre o localidad ---------- */
const SIN_CONSULTA = { texto: '', mensaje: '', iglesias: [], lugares: [], pendiente: false, localidad: false };
let turnoConsulta = 0, siguienteNominatim = 0;
let consulta = zonaLocal.lugar ? { ...SIN_CONSULTA, texto: zonaLocal.lugar.n, localidad: true } : SIN_CONSULTA;
const busquedas = new Map();
const NOMINATIM = 'https://nominatim.openstreetmap.org';

async function pideNominatim(ruta, parametros) {
  const ahora = Date.now(), inicio = Math.max(ahora, siguienteNominatim);
  siguienteNominatim = inicio + 1100;
  if (inicio > ahora) await new Promise((ok) => setTimeout(ok, inicio - ahora));
  return pide(`${NOMINATIM}/${ruta}?${new URLSearchParams(parametros)}`, {}, 7);
}

function buscaConCache(clave, lee) {
  const anterior = busquedas.get(clave);
  if (anterior && Date.now() - anterior.fecha < 10 * 60e3) return anterior.datos;
  if (busquedas.size >= 24) busquedas.delete(busquedas.keys().next().value);
  const entrada = { fecha: Date.now() };
  const invalida = () => { if (busquedas.get(clave) === entrada) busquedas.delete(clave); };
  entrada.datos = lee().then((datos) => {
    if (datos.incompleta) invalida();
    return datos;
  }, (e) => { invalida(); throw e; });
  busquedas.set(clave, entrada);
  return entrada.datos;
}

function compruebaHorario(p) {
  return buscaConCache(`ficha:${p.id}`, async () => {
    const alcance = 1;
    const [mapa, horarios] = await Promise.allSettled([
      iglesias(p, alcance, 7),
      horariosEmber(Ember.urlCerca(p, alcance), 7),
    ]);
    const alrededor = D.une(mapa.value || [], { ...p, gps: true }, alcance, horarios.value || []);
    const templo = D.completaTemplo(p, alrededor);
    const cotejo = await Fuentes.coteja([templo], 1);
    return { templos: cotejo.templos, incompleta: cotejo.incompleta || mapa.status === 'rejected' || horarios.status === 'rejected' };
  });
}

async function mapaPorNombre(q) {
  const datos = await pideNominatim('search', {
    q, format: 'jsonv2', limit: 10, 'accept-language': 'es', layer: 'address,poi',
    addressdetails: 1, extratags: 1, polygon_geojson: 1, polygon_threshold: 0.00015,
  });
  if (!Array.isArray(datos)) throw new Error('Respuesta de búsqueda incompleta');
  const lugares = datos.map(x => ({ lugar: D.lugarBuscado(x), etiqueta: x.display_name,
    importancia: Number(x.importance) || 0 })).filter(x => x.lugar);
  const idOsm = (e) => `${e.type}:${e.id}`;
  const referencias = new Map(datos.map(D.referenciaTemplo).filter(Boolean).map((e) => [idOsm(e), e]));
  const pendientes = [...referencias.values()].filter(({ tags }) => tags.amenity !== 'place_of_worship' || !tags.denomination || !(tags.mass_times || tags.service_times));
  let incompleta = false;
  if (pendientes.length) {
    try {
      const porId = pendientes.map(({ type, id }) => `${type}(id:${id});`).join('');
      const detalles = await consultaOsm(`[out:json][timeout:6];(${porId});out tags;`, 7, 2500);
      for (const e of detalles) {
        const id = idOsm(e), anterior = referencias.get(id);
        if (anterior && e.tags) referencias.set(id, { ...anterior, tags: { ...anterior.tags, ...e.tags } });
      }
    } catch { incompleta = true; }
  }
  return { lugares, templos: [...referencias.values()], separacion: D.separaLocalidad(q, datos), incompleta };
}

function resultadosDeConsulta() {
  if (consulta.localidad) return lista(zonaLocal);
  const contexto = templosConocidos(), ahora = new Date(), punto = origen();
  return consulta.iglesias.map(p => conHorarioVisible(D.completaTemplo(p, contexto), ahora, punto));
}

function ordenaLugares(lugares, texto) {
  const punto = origen(), q = D.llano(texto).trim();
  const exacta = ({ lugar }) => D.llano(lugar.n) === q;
  const ordenadas = [...lugares].sort((a, b) => Number(b.lugar.esLocalidad) - Number(a.lugar.esLocalidad) ||
    Number(exacta(b)) - Number(exacta(a)) ||
    (punto ? D.km(a.lugar, punto) - D.km(b.lugar, punto) : b.importancia - a.importancia));
  return ordenadas.filter(({ lugar: l }, i) => !ordenadas.slice(0, i).some(({ lugar: anterior }) =>
    l.clave === anterior.clave || (l.esLocalidad && anterior.esLocalidad && l.pais === anterior.pais &&
      D.llano(l.n) === D.llano(anterior.n) && D.km(l, anterior) < 2)));
}

function muestraConsulta() {
  if (ruta() === 'mapa' && mapaDeBusqueda()) { actualizaMapa(); return; }
  if (ruta() !== 'buscar' || !$('#qn')) return;
  const misa = $('#iq'), sitios = $('#lq'), mensaje = $('#qn');
  const L = resultadosDeConsulta(), l = consulta.localidad && zonaLocal.lugar;
  $('.tabs a[data-tab="mapa"]').hash = destinoMapa();
  $('#q-buscar').disabled = consulta.pendiente || consulta.texto.trim().length < 2;
  mensaje.textContent = l
    ? zonaLocal.estado ? 'Buscando iglesias…' : zonaLocal.fallo || (L.length ? '' : 'No se han encontrado iglesias católicas en esta zona.')
    : consulta.mensaje;
  mensaje.hidden = !mensaje.textContent;
  $('#iq-titulo').textContent = l ? `Iglesias católicas ${l.esLocalidad ? 'en' : 'cerca de'} ${l.n}` : 'Iglesias católicas';
  misa.parentElement.hidden = !L.length;
  $('#mapa-busqueda').parentElement.hidden = !L.length;
  sitios.parentElement.hidden = !consulta.lugares.length;
  misa.innerHTML = l ? L.map(p => fila(p)).join('') : L.map(p => {
    const sitio = [...new Set([p.d || p.v, p.region, p.pais?.toUpperCase()])].filter(Boolean).join(' · ');
    const nota = p.discrepan ? ' · Horario por confirmar' : '';
    return `<button type="button" class="fila" data-p="${esc(p.id)}" aria-haspopup="dialog">${ico('iglesia')}<span class="t">${esc(p.n)}${sitio ? `<small>${esc(sitio + nota)}</small>` : ''}</span>${lado(p)}</button>`;
  }).join('');
  sitios.innerHTML = consulta.lugares.map(({ etiqueta, lugar }, i) => {
    const [a, ...b] = (etiqueta || lugar.n).split(', ');
    const titulo = lugar.esLocalidad ? a : `Cerca de ${a}`;
    return `<button type="button" class="fila" data-sitio="${i}">${ico('cerca')}<span class="t">${esc(titulo)}<small>${esc(b.join(', ') || lugar.n)}</small></span>${ico('der')}</button>`;
  }).join('');
}

function seleccionaLocalidad(lugar) {
  turnoConsulta++;
  consulta = { ...SIN_CONSULTA, texto: lugar.n, localidad: true };
  const entrada = $('#q');
  if (entrada) entrada.value = lugar.n;
  carga(zonaLocal, lugar);
  if (location.hash === '#buscar/mapa') navega('mapa/buscar');
  actualizaOrigen();
}

async function buscaPorZonaDeLaIglesia(q) {
  const coma = q.lastIndexOf(','), fin = q.match(/\s+([\p{L}][\p{L}\p{M}-]{2,})$/u);
  const nombre = (coma > 0 ? q.slice(0, coma) : fin ? q.slice(0, fin.index) : '').trim();
  const municipio = (coma > 0 ? q.slice(coma + 1) : fin?.[1] || '').trim();
  if (!nombre || !municipio) return null;
  const clave = D.llano(municipio).replace(/\s+/g, ' ');
  const lectura = await buscaConCache(`mapa:${clave}`, () => mapaPorNombre(municipio)).catch(() => null);
  if (!lectura) return null;
  const sitios = lectura.lugares.filter(({ lugar: l }) => l.esLocalidad && D.llano(l.n) === clave);
  const lugares = ordenaLugares(sitios, municipio);
  const lugar = lugares.length === 1 ? lugares[0].lugar : await Fuentes.identificaLocalidad(q, lugares.map(x => x.lugar));
  if (!lugar) return { iglesias: [], lugares, incompleta: lectura.incompleta };
  const limite = Math.min(lugar.alcance, 18);
  const [mapa, ember] = await Promise.allSettled([iglesias(lugar, limite, 8), horariosEmber(Ember.urlCerca(lugar, limite), 8)]);
  const candidatos = D.iglesiasPorNombre(nombre, mapa.value || [], ember.value || [], lugar).slice(0, 12);
  const cotejo = await Fuentes.coteja(candidatos.map(p => conLocalidad(p, lugar)));
  return { iglesias: cotejo.templos, lugares, incompleta: cotejo.incompleta || mapa.status === 'rejected' || ember.status === 'rejected' };
}

async function buscaTexto(q) {
  const n = ++turnoConsulta, clave = D.llano(q).replace(/\s+/g, ' ');
  const conocidas = () => [...templosConocidos(), ...guardadas];
  const buscaDirectorio = (nombre) => buscaConCache(`horarios:${D.llano(nombre)}`, () => horariosEmber(Ember.urlNombre(nombre), 7));
  const locales = D.iglesiasPorNombre(q, [], conocidas());
  consulta = { ...SIN_CONSULTA, texto: q, pendiente: true, mensaje: 'Buscando…', iglesias: locales.slice(0, 12) };
  muestraConsulta();
  actualizaOrigen();
  const [mapa, horarios] = await Promise.allSettled([
    buscaConCache(`mapa:${clave}`, () => mapaPorNombre(q)),
    buscaDirectorio(q),
  ]);
  if (n !== turnoConsulta) return;
  const { lugares: sitios = [], templos = [], separacion, incompleta } = mapa.value || {};
  let lugares = ordenaLugares(sitios, q);
  // El nombre de una localidad también puede formar parte del nombre de otro templo, en otro país.
  if (lugares.some(({ lugar: l }) => l.esLocalidad && D.llano(l.n) === clave)) {
    consulta = { texto: q, pendiente: false, mensaje: '', iglesias: [], lugares };
    muestraConsulta();
    return;
  }
  const resolver = (registros) => D.iglesiasPorNombre(separacion?.nombre || q, templos,
    [...conocidas(), ...registros], separacion?.localidad).slice(0, 12);
  const horariosIniciales = horarios.value || [];
  let encontrados = horariosIniciales;
  let iglesias = resolver(encontrados), directorioIncompleto = horarios.status === 'rejected';
  if (separacion && !iglesias.some(D.conHorario)) {
    try {
      const adicionales = await buscaDirectorio(separacion.nombre);
      if (n !== turnoConsulta) return;
      encontrados = [...horariosIniciales, ...adicionales];
      iglesias = resolver(encontrados);
      directorioIncompleto = false;
    } catch { directorioIncompleto = true; }
  }
  if (n !== turnoConsulta) return;
  const sinDenominacion = templos.map(D.deOsm).filter(p => p && !p.catolica && (!separacion?.localidad || D.enLocalidad(p, separacion.localidad)));
  const cotejo = await Fuentes.coteja([...iglesias, ...sinDenominacion]);
  if (n !== turnoConsulta) return;
  iglesias = resolver([...encontrados, ...cotejo.templos]);
  let fallo = incompleta || cotejo.incompleta || mapa.status === 'rejected' || directorioIncompleto;
  if (!iglesias.length) {
    const zona = await buscaPorZonaDeLaIglesia(q);
    if (n !== turnoConsulta) return;
    if (zona?.iglesias.length || zona?.lugares.length) {
      iglesias = zona.iglesias;
      lugares = zona.lugares;
      fallo ||= zona.incompleta;
    }
  }
  const mensaje = iglesias.length || lugares.length
    ? (fallo ? 'Resultados disponibles. La búsqueda en línea está incompleta.' : '')
    : fallo ? 'No se ha podido completar la búsqueda. Inténtalo de nuevo.' : 'No hay coincidencias. Si buscas una iglesia, prueba a añadir la localidad.';
  consulta = { texto: q, pendiente: false, mensaje, iglesias, lugares };
  muestraConsulta();
}

/* ---------- pantallas ---------- */
let vista = '', controladorMapa = null;
const PEST = [['inicio', 'cerca', 'Cerca'], ['buscar', 'buscar', 'Buscar'], ['mapa', 'mapa', 'Mapa'], ['guardadas', 'marca', 'Guardadas'], ['ajustes', 'rueda', 'Ajustes']];
const TITULO = { buscar: 'Buscar', mapa: 'Mapa', guardadas: 'Guardadas', ajustes: 'Ajustes' };
const ruta = () => {
  const h = location.hash.slice(1);
  if (h === 'buscar/mapa') return 'buscar';
  if (h === 'mapa/buscar') return 'mapa';
  return Object.hasOwn(TITULO, h) || h === 'misal' ? h : 'inicio';
};
const mapaDeBusqueda = () => location.hash === '#mapa/buscar' && !!consulta.texto;
const esVistaCerca = () => ruta() === 'inicio' || (ruta() === 'mapa' && !mapaDeBusqueda());
const destinoMapa = () => ruta() === 'buscar' && (consulta.localidad || consulta.iglesias.length) ? 'mapa/buscar' : 'mapa';
function navega(destino) {
  const hash = destino === 'inicio' ? '' : '#' + destino;
  if (location.hash !== hash) location.hash = hash;
  else pinta();
}
const ve = (v) => { if (ruta() !== v) navega(v === 'mapa' ? destinoMapa() : v); else pinta(); };
const lado = (p) => p.x ? `<span class="h">${p.x.h}<small>${cuando(p.x)}</small></span>` : `${p.discrepan ? '<span class="h sin">Por<br>confirmar</span>' : `<span class="h sin">Sin horario${p.tel ? '<br>Hay teléfono' : ''}</span>`}`;
const indicacion = (p) => p.discrepan ? 'Horario por confirmar' : p.x?.estado === 'orientativo' ? 'Horario orientativo' : p.x?.hueco ? 'Horarios parciales' : '';
const fila = (p, masCercana = false) => `<button class="fila" data-p="${esc(p.id)}"><span class="t">${esc(p.n)}<small>${[masCercana && 'Más cercana', p.k != null && dist(p.k), p.v, indicacion(p)].filter(Boolean).map(esc).join(' · ')}</small></span>${lado(p)}</button>`;
const botonMapa = (id = '') => `<button type="button" class="boton-mapa" ${id ? `id="${id}"` : ''} data-mapa-iglesias>${ico('mapa')}Ver en el mapa</button>`;
const avisoDia = (esEspana) => { const e = esEspana && D.especial(new Date()); return e ? `<div class="aviso-dia">${ico('aviso')}<span>Hoy es ${esc(e)}. Las parroquias suelen cambiar el horario: confírmalo antes de ir.</span></div>` : ''; };
function avisoOrigen() {
  if (origen() || !muestraAvisoGps) return '';
  if (solicitudGps) return '<p class="intro" role="status">Buscando tu ubicación…</p>';
  if (!falloGps || (ruta() === 'inicio' && falloGps === zonaCerca.fallo)) return '';
  const reintentar = navigator.geolocation ? ' <button type="button" data-origen style="border:0;background:none;padding:0;color:var(--app);font:inherit;font-weight:750">Usar mi ubicación</button>' : '';
  return `<div class="aviso-dia aviso-origen">${ico('cerca')}<span>${esc(falloGps)}${reintentar}</span></div>`;
}
const V = {
  inicio() {
    const { lugar, estado, fallo, radio } = zonaCerca;
    if (!lugar && !estado) return `<section class="lectura-portada"><div class="rotulo-lectura">Iglesias a tu alrededor</div><div class="titulo-lectura"><h1>¿Dónde hay misa?</h1></div><p>La app busca las iglesias cercanas y te dice la próxima misa. Si no hay horario publicado, te da la dirección y el teléfono.</p>
      <div class="continuar"><button data-gps style="flex:1;width:auto;border-radius:50px;background:var(--ink);color:var(--paper);display:flex;align-items:center;justify-content:center;gap:11px;font:730 17px/1.3 var(--fu)">${ico('cerca')}Buscar cerca de mí</button></div></section>${fallo ? `<div class="aviso-dia">${ico('aviso')}<span>${esc(fallo)}</span></div>` : ''}<a class="acceso" href="#buscar" style="margin-top:22px">${ico('buscar')}<span><strong>Buscar iglesia o localidad</strong><small>Para un viaje o si no quieres dar tu ubicación</small></span>${ico('der')}</a>`;
    const L = lista(), punto = origenCerca(), conOrigen = !!punto;
    const aproximada = punto?.precision > 1000;
    const donde = conOrigen ? (aproximada ? 'según tu ubicación aproximada' : 'cerca de ti') : 'en tu última zona';
    const orden = conOrigen ? aj.orden : 'hora';
    if (estado === 'sitio' || (estado && !L.length)) return `<div class="vacio" role="status"><div class="gira"></div><p>${estado === 'sitio' ? 'Buscando dónde estás…' : 'Buscando iglesias…'}</p></div>`;
    // El horario encabeza la portada. El templo más cercano puede ser otro.
    const calidad = { personal: 0, publicado: 0, orientativo: 1, discrepa: 2 };
    const C = L.filter((p) => p.y).sort((a, b) => calidad[a.y.estado] - calidad[b.y.estado] || a.y.t - b.y.t || porDistancia(a, b)), m = C[0];
    const masCercana = conOrigen && !aproximada && !estado ? L[0] : null;
    const accesoCercana = masCercana && m !== masCercana
      ? `<button type="button" class="iglesia-cercana" data-p="${esc(masCercana.id)}" aria-haspopup="dialog">
          <span><small>Iglesia más cercana · ${dist(masCercana.k)}</small><strong>${esc(masCercana.n)}</strong></span>${ico('der')}
        </button>` : '';
    const avisoHorario = m?.y.estado === 'discrepa' ? 'Hay horarios distintos para ese día.' : m?.y.estado === 'orientativo' ? 'Consulta el horario con la parroquia.' : '';
    const rotulo = estado ? 'Comprobando horarios' : m?.y.estado === 'discrepa' ? 'Próximo horario por confirmar' : m?.y.estado === 'orientativo' ? 'Próximo horario orientativo' : m?.y.hueco ? 'Próximo horario disponible' : 'Próxima misa';
    const recorrido = m?.k == null ? '' : `<p>${m === masCercana ? 'Más cercana · ' : ''}A ${dist(m.k)} de ti${estimaViaje(m) ? ', ' + llega(m.k) : ''}.</p>`;
    const cab = m ? `<div class="rotulo-lectura">${rotulo} ${esc(donde)}</div><div class="titulo-lectura"><h1>${cuando(m.y)}, ${m.y.h}</h1></div><div class="referencia-lectura">${esc([m.n, m.v].filter(Boolean).join(' · '))}</div>${recorrido}${avisoHorario ? `<p>${avisoHorario}</p>` : ''}
      <div class="continuar"><a href="${esc(rutaA(m))}" target="_blank" rel="noopener">${ico('ruta')}Cómo llegar${ico('flecha')}</a>${m.tel ? `<a class="icono-solo" href="tel:${esc(nTel(m))}" aria-label="Llamar a la parroquia">${ico('tel')}</a>` : ''}<button data-p="${esc(m.id)}" aria-label="Ver el horario completo">${ico('info')}</button></div>`
      : `<div class="rotulo-lectura">Iglesias ${esc(donde)}</div><div class="titulo-lectura"><h1>${L.length ? 'Sin horario disponible' : 'Sin iglesias católicas encontradas'}</h1></div><p>${L.length ? 'Abre una iglesia para consultar su web o llamar.' : 'Prueba a buscar más lejos o por localidad.'}</p>`;
    return `<section class="lectura-portada">${cab}${accesoCercana}</section>` + avisoDia(L.some(p => p.pais === 'es')) + (fallo ? `<div class="aviso-dia">${ico('aviso')}<span>${esc(fallo)} <button data-gps style="border:0;background:none;padding:0;color:var(--app);font:inherit;font-weight:750">Reintentar</button></span></div>` : '') + `<div class="titulo-explorar"><h2>${L.length} ${L.length === 1 ? 'iglesia católica' : 'iglesias católicas'} ${conOrigen && !aproximada ? `en un radio de ${radio} km` : esc(donde)}</h2><button data-gps style="border:0;background:none;color:var(--app);font:700 14px/1.3 var(--fu);min-height:44px" ${estado ? 'disabled' : ''}>${estado ? 'Buscando…' : 'Actualizar'}</button></div>
      ${L.length ? avisoOrigen() : ''}
      <div class="seg" role="group" aria-label="Ordenar">${[['distancia', 'Por distancia'], ['hora', 'Por hora']].map(([k, t]) => `<button data-orden="${k}" class="${orden === k ? 'on' : ''}" aria-pressed="${orden === k}" ${k === 'distancia' && !conOrigen && solicitudGps ? 'disabled' : ''}>${t}</button>`).join('')}</div>
      ${L.length ? `<div class="list" style="overflow:hidden;margin-top:12px">${(orden === 'hora' ? [...L].sort(porHora) : L).map(p => fila(p, p === masCercana)).join('')}</div>` : ''}${radio < 50 ? `<button class="negro" data-lejos ${estado ? 'disabled' : ''}>${ico('buscar')}Buscar más lejos</button>` : ''}`;
  },
  buscar: () => `<div data-buscador><form class="sbox" data-buscador-campo role="search"><campo-buscador><input id="q" type="search" value="${esc(consulta.texto)}" placeholder="Iglesia o localidad" aria-label="Nombre de iglesia, localidad o dirección" autocomplete="off" enterkeyhint="search" maxlength="160"></campo-buscador><button type="submit" id="q-buscar">Buscar</button></form>
    <div data-buscador-resultados role="region" aria-label="Resultados de búsqueda">
    <p class="intro" id="qn" role="status" hidden></p>
    <div class="busqueda-mapa" hidden>${botonMapa('mapa-busqueda')}</div>
    <section class="busqueda-grupo" aria-labelledby="iq-titulo" hidden><h2 class="lh" id="iq-titulo">Iglesias católicas</h2><div class="list" id="iq"></div></section>
    <section class="busqueda-grupo" aria-labelledby="lq-titulo" hidden><h2 class="lh" id="lq-titulo">Localidades y direcciones</h2><div class="list" id="lq"></div></section>
    </div><button class="negro" data-gps>${ico('cerca')}Cerca de mí</button></div>`,
  mapa: () => `<section class="mapa-vista" aria-label="Mapa de iglesias católicas"><div data-lienzo class="mapa-canvas"></div>
    <div class="mapa-resumen"><strong data-zona-mapa hidden></strong><p data-estado-mapa role="status" hidden></p><p data-teselas-mapa role="status">Cargando mapa…</p><button class="boton-mapa" type="button" data-reintentar-mapa hidden>Reintentar</button></div>
    <div class="mapa-zoom cristal mandos" role="group" aria-label="Zoom del mapa" hidden><button type="button" data-acerca-mapa aria-label="Acercar">${ico('mas')}</button><button type="button" data-aleja-mapa aria-label="Alejar">${ico('menos')}</button></div>
    <div class="mapa-acciones cristal mandos"><button type="button" data-gps>${ico('cerca')}Cerca de mí</button><button type="button" data-centrar-mapa aria-label="Centrar mapa en las iglesias" hidden>${ico('centrar')}</button></div></section>`,
  guardadas() {
    const ahora = new Date(), punto = origen(), L = fichasGuardadas().map((p) => conHorarioVisible(p, ahora, punto));
    if (L.length) {
      const aviso = avisoOrigen();
      const activar = !punto && !aviso && navigator.geolocation ? '<button type="button" class="negro" data-origen>Usar mi ubicación</button>' : '';
      return `<div class="lh">Tus parroquias</div>${aviso}<div class="list" style="overflow:hidden">${L.map(p => fila(p)).join('')}</div>${activar}<p class="pie-ajustes">Se ven también sin conexión.</p>`;
    }
    return `<div class="vacio">${ico('marca')}<p>${guardadas.length ? 'Pendientes de confirmar como católicas' : 'Aún no hay parroquias guardadas.'}</p><p class="intro">${guardadas.length ? 'Vuelve a buscar en la localidad de la iglesia.' : 'Abre una iglesia y toca Guardar.'}</p></div>`;
  },
  ajustes: () => `<div class="em-menu em-ajustes"><section class="em-menu em-grupo"><h2>Opciones</h2><div class="em-lista">${[['mapa', 'Fondo y mapas', 'aa'], ['info', 'De dónde salen los horarios', 'fuentes'], ['actualizar', 'Buscar actualizaciones', 'version'], ['instalar', 'Instalación y uso sin conexión', 'instalar']].map(([i, t, a]) => `<button type="button" class="em-fila" data-hoja="${a}">${emi(i)}<span>${t}</span>${emi('der')}</button>`).join('')}<a class="em-fila" href="#misal">${emi('libro')}<span>Abrir el Misal</span>${emi('der')}</a></div></section><p class="em-pie">Versión ${VERSION}</p>
    <section class="em-menu em-grupo"><h2>Menús emergentes</h2><div class="em-lista"><label class="em-fila"><span>Desenfocar el fondo<small>Si lo desactivas, el fondo se oscurecerá.</small></span><input type="checkbox" role="switch" data-des ${aj.desenfoque ? 'checked' : ''} aria-label="Desenfocar el fondo"></label></div></section></div>`,
};
function misal(abre) { // un marco a pantalla completa, con el botón para volver
  let c = $('#misal'); if (!abre) { if (c) { c.remove(); raiz.style.overflow = ''; raiz.style.removeProperty('--cielo'); ponFondo(); } return; } if (c) return;
  $('dialog[open]')?.close(); c = document.createElement('section'); c.id = 'misal'; c.setAttribute('aria-label', 'Misal Romano');
  c.innerHTML = `<div class="vuelve"><button type="button">${ico('atras')}Misas cerca</button></div><iframe src="${MISAL}" title="Misal Romano" allow="autoplay; fullscreen; screen-wake-lock"></iframe>`;
  const de = vista || 'ajustes'; c.querySelector('button').onclick = () => { location.hash = de === 'inicio' || de === 'misal' ? '' : de; }; document.body.append(c); raiz.style.overflow = 'hidden';
  // La franja del reloj toma el color del Misal, también si allí se cambia el fondo.
  const mc = c.querySelector('iframe'), tono = () => { let t; try { t = mc.contentDocument.querySelector('meta[name=theme-color]').content; } catch {} if (!c.isConnected || !/^#[0-9a-f]{6}$/i.test(t || '')) return; raiz.style.setProperty('--cielo', t); $('meta[name=theme-color]').content = t; const [r, g, b] = [1, 3, 5].map((i) => parseInt(t.slice(i, i + 2), 16)); c.classList.toggle('oscuro', r * 0.3 + g * 0.6 + b * 0.1 < 120); };
  mc.onload = () => { tono(); try { const h = mc.contentDocument.head; new mc.contentWindow.MutationObserver(tono).observe(h, { subtree: true, childList: true, attributes: true, attributeFilter: ['content'] }); } catch {} };
}
function actualizaMapa() {
  if (!controladorMapa) return;
  const porConsulta = mapaDeBusqueda(), porNombre = porConsulta && !consulta.localidad;
  const zonaResultados = porConsulta ? zonaLocal : zonaCerca;
  const { lugar, estado, fallo } = zonaResultados;
  const puntos = (porConsulta ? resultadosDeConsulta() : lista())
    .filter(p => p.catolica && Number.isFinite(p.la) && Number.isFinite(p.lo));
  const ubicacion = origen();
  const aqui = porConsulta ? null : origenCerca();
  const zona = porConsulta ? consulta.texto : lugar ? (aqui ? 'Cerca de ti' : 'Última zona') : '';
  const centro = porNombre ? null : aqui || lugar;
  const clave = porNombre ? `nombre:${consulta.texto}` : lugar?.clave || (lugar ? `${lugar.la.toFixed(2)},${lugar.lo.toFixed(2)}` : 'sin-zona');
  let aviso = porNombre ? consulta.mensaje : fallo;
  if (!porNombre && estado === 'sitio') aviso = 'Buscando tu ubicación…';
  else if (!porNombre && estado) aviso = 'Buscando iglesias…';
  else if (!puntos.length && !aviso) aviso = zona ? 'No se han encontrado iglesias católicas.' : 'Usa tu ubicación o busca una iglesia o localidad.';
  for (const [selector, texto] of [['[data-zona-mapa]', zona], ['[data-estado-mapa]', aviso]]) {
    const nodo = $(selector);
    if (nodo.textContent !== texto) nodo.textContent = texto;
    nodo.hidden = !texto;
  }
  const botonGps = main.querySelector('[data-gps]');
  botonGps.disabled = !porConsulta && !!zonaCerca.estado;
  controladorMapa.actualiza({ puntos, centro, ubicacion, clave });
}

let pintado = '';
function pinta(paso) {
  if (ruta() === 'misal') return misal(true); misal(false);
  const v = ruta(), igual = v === vista && (v !== 'buscar' || main.dataset.desdeMapa === String(location.hash === '#buscar/mapa')), y = scrollY;
  if (v === 'mapa' && igual) { actualizaMapa(); return; }
  controladorMapa?.destruye(); controladorMapa = null;
  vista = v;
  const aa = '<button class="aa" data-hoja="aa" aria-label="Fondo y mapas" aria-haspopup="dialog">Aa</button>';
  const buscador = (href) => `<a class="buscar-cabecera" href="${href}" aria-label="Buscar iglesia o localidad">${ico('buscar')}</a>`;
  main.dataset.vista = v; main.innerHTML = pintado = V[v]();
  const desdeMapa = location.hash === '#buscar/mapa';
  main.dataset.desdeMapa = String(desdeMapa);
  $('.bar').innerHTML = v === 'inicio' ? `<a class="marca" href="#" aria-label="Misas cerca, inicio">${SIMBOLO}<span>Misas <b>cerca</b></span></a><div class="acciones">${aa}${buscador('#buscar')}</div>` : `<a class="back" href="${desdeMapa ? '#mapa' : '#'}" aria-label="${desdeMapa ? 'Volver al mapa' : 'Volver'}">${ico('atras')}</a><div class="bt">${TITULO[v]}</div><div class="acciones">${aa}${v === 'mapa' ? buscador('#buscar/mapa') : ''}</div>`;
  $('.tabs a[data-tab="mapa"]').hash = destinoMapa();
  Cristal.a(PEST.findIndex((p) => p[0] === v)); if (!igual) Cristal.grande();
  delete main.dataset.emPaso;
  if (paso && v !== 'mapa') { void main.offsetWidth; main.dataset.emPaso = paso; }
  scrollTo(0, igual ? y : 0);
  if (v === 'mapa') {
    controladorMapa = MapaIglesias.monta($('.mapa-vista'), p => abreP(p.id, p));
    actualizaMapa();
  }
  if (v === 'buscar') {
    const entrada = $('#q');
    entrada.oninput = () => {
      turnoConsulta++;
      consulta = { ...SIN_CONSULTA, texto: entrada.value };
      muestraConsulta();
    };
    $('.sbox').onsubmit = (e) => {
      e.preventDefault();
      const q = entrada.value.trim();
      if (q.length < 2 || consulta.pendiente) return;
      entrada.blur();
      buscaTexto(q);
    };
    muestraConsulta();
  }
}
addEventListener('hashchange', () => {
  pinta('tab');
  if (esVistaCerca()) actualizaCerca(ruta() === 'inicio');
  else if (!origen() && (mapaDeBusqueda() || consulta.localidad && ruta() === 'buscar' || ruta() === 'guardadas' && guardadas.length)) actualizaOrigen();
});

/* ---------- hojas ---------- */
function hoja(titulo, html, monta, { deslizable = false, clase = '', pie = '' } = {}) {
  $('dialog[open]')?.close(); const d = document.createElement('dialog'); d.className = 'em-menu em-hoja'; d.setAttribute('aria-labelledby', 'th');
  if (clase) d.classList.add(clase);
  const cabecera = `<div class="em-titulo"><h2 id="th" tabindex="-1">${esc(titulo)}</h2><button type="button" aria-label="Cerrar ventana" data-cierra>${emi('cerrar')}</button></div>`;
  const contenido = deslizable
    ? `<div class="ficha-cabecera"><button type="button" class="tirador-ficha" aria-label="Ampliar ficha" aria-expanded="false" aria-controls="contenido-ficha"></button>${cabecera}</div><div class="em-contenido" id="contenido-ficha">${html}</div>`
    : `${cabecera}<div class="em-contenido">${html}</div>`;
  d.innerHTML = `<span class="color-estado-dialogo" aria-hidden="true"></span><div class="em-superficie">${contenido}${pie}</div>`;
  if (deslizable) d.classList.add('ficha-iglesia');
  document.body.append(d); d.addEventListener('close', () => { d.remove(); if (!$('dialog[open]')) raiz.style.overflow = ''; }); d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-cierra]')) d.close(); });
  d.showModal(); d.querySelector('h2').focus({ preventScroll: true }); raiz.style.overflow = 'hidden';
  if (deslizable) arrastrarFicha(d);
  monta?.(d, (s) => d.querySelector(s)); return d;
}

function arrastrarFicha(dialogo) {
  const superficie = dialogo.querySelector('.em-superficie');
  const cabecera = dialogo.querySelector('.ficha-cabecera');
  const tirador = cabecera.querySelector('.tirador-ficha');
  const contenido = dialogo.querySelector('.em-contenido');
  const reducir = matchMedia('(prefers-reduced-motion: reduce)');
  const movil = () => tirador.getClientRects().length > 0;
  const ampliada = () => dialogo.hasAttribute('data-ampliada');
  let dedo, posiciones, animacion, destinoPendiente, fotograma = 0, omitirClic = false;

  function etiquetar() {
    const abierta = ampliada();
    const ampliable = posiciones ? posiciones.media - posiciones.arriba > 1 : contenido.scrollHeight > contenido.clientHeight + 1;
    tirador.setAttribute('aria-expanded', String(abierta));
    tirador.setAttribute('aria-label', abierta ? 'Reducir ficha' : ampliable ? 'Ampliar ficha' : 'Cerrar ficha');
  }
  const trasladar = (y) => `translate3d(0, ${y - posiciones.arriba}px, 0)`;
  function preparar() {
    const actual = superficie.getBoundingClientRect().top;
    animacion?.cancel(); animacion = null; destinoPendiente = null;
    if (!posiciones) {
      const abierta = ampliada(), scroll = contenido.scrollTop;
      dialogo.removeAttribute('data-ampliada');
      const media = superficie.getBoundingClientRect().top;
      dialogo.setAttribute('data-deslizando', '');
      const entera = superficie.getBoundingClientRect();
      posiciones = { arriba: entera.top, media, cierre: entera.bottom + 16 };
      dialogo.toggleAttribute('data-ampliada', abierta);
      contenido.scrollTop = scroll;
    }
    superficie.style.transform = trasladar(actual);
    return actual;
  }
  function fijar(destino) {
    if (destino === 'cierre') dialogo.close();
    animacion?.cancel(); animacion = null; destinoPendiente = null; posiciones = null;
    dialogo.toggleAttribute('data-ampliada', destino === 'arriba');
    dialogo.removeAttribute('data-deslizando');
    superficie.style.removeProperty('transform');
    if (dialogo.open) etiquetar();
  }
  function asentar(destino, desde) {
    const hasta = posiciones[destino], distancia = Math.abs(hasta - desde);
    if (reducir.matches || distancia < 1) return fijar(destino);
    destinoPendiente = destino;
    animacion = superficie.animate([
      { transform: trasladar(desde) }, { transform: trasladar(hasta) },
    ], { duration: Math.min(355, 210 + distancia * .55), easing: 'cubic-bezier(.24,.57,.34,1)', fill: 'both' });
    animacion.onfinish = () => fijar(destino);
  }

  function empezar(id, x, y, tiempo, desdeContenido = false) {
    if (dedo || !movil()) return false;
    omitirClic = false;
    dedo = { id, x, y, tiempo, ultimaY: y, velocidad: 0, desdeContenido, arrastra: false };
    return true;
  }
  function mover(x, y, tiempo) {
    const dy = y - dedo.y, dx = x - dedo.x;
    if (!dedo.arrastra) {
      if (Math.max(Math.abs(dy), Math.abs(dx)) < 5) return false;
      omitirClic = true;
      if (Math.abs(dx) >= Math.abs(dy) || (dedo.desdeContenido && dy < 0)) { dedo = null; return false; }
      const enMovimiento = !!animacion;
      dedo.inicio = preparar() - (enMovimiento ? dy : 0);
      dedo.arrastra = true;
    }
    const intervalo = Math.max(8, tiempo - dedo.tiempo);
    const velocidad = (y - dedo.ultimaY) / intervalo;
    dedo.velocidad = (dedo.velocidad + velocidad) / 2;
    dedo.ultimaY = y; dedo.tiempo = tiempo;
    dedo.posicion = Math.min(posiciones.cierre, Math.max(posiciones.arriba, dedo.inicio + dy));
    if (!fotograma) fotograma = requestAnimationFrame(() => {
      fotograma = 0;
      if (dedo?.arrastra) superficie.style.transform = trasladar(dedo.posicion);
    });
    return true;
  }
  function soltar(tiempo, cancelado = false) {
    const gesto = dedo; dedo = null;
    if (!gesto?.arrastra) return;
    cancelAnimationFrame(fotograma); fotograma = 0;
    const actual = superficie.getBoundingClientRect().top;
    const { arriba, media, cierre } = posiciones;
    const { posicion, velocidad } = gesto;
    const impulso = tiempo - gesto.tiempo < 85 ? Math.max(-105, Math.min(105, velocidad * 115)) : 0;
    const prevista = posicion + impulso;
    const distancia = Math.min(94, (media - arriba) / 2);
    let destino = ampliada() ? 'arriba' : 'media';
    if (!cancelado) {
      const umbral = ampliada() ? arriba + distancia : media - distancia;
      destino = media - arriba > 1 && prevista < umbral ? 'arriba' : 'media';
      if (posicion > media + 18 && prevista >= media + Math.min(108, (cierre - media) * .28)) destino = 'cierre';
    }
    asentar(destino, actual);
  }

  cabecera.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.button !== 0 || dedo) return;
    omitirClic = false;
    if (!e.target.closest('[data-cierra]') && empezar(e.pointerId, e.clientX, e.clientY, e.timeStamp)) e.target.setPointerCapture(e.pointerId);
  });
  const esPuntero = (e) => dedo && !dedo.desdeContenido && e.pointerId === dedo.id;
  cabecera.addEventListener('pointermove', (e) => {
    if (esPuntero(e)) mover(e.clientX, e.clientY, e.timeStamp);
  });
  cabecera.addEventListener('pointerup', (e) => {
    if (esPuntero(e)) soltar(e.timeStamp);
  });
  for (const evento of ['pointercancel', 'lostpointercapture']) {
    cabecera.addEventListener(evento, (e) => { if (esPuntero(e)) soltar(e.timeStamp, true); });
  }

  // Desde el principio de la lista, tirar hacia abajo mueve la ficha.
  // El navegador sigue haciendo el scroll del contenido en los demás casos.
  contenido.addEventListener('touchstart', (e) => {
    if (e.touches.length !== 1 || contenido.scrollTop > 0 || e.target.closest('button, a')) return;
    const t = e.touches[0]; empezar(t.identifier, t.clientX, t.clientY, e.timeStamp, true);
  }, { passive: true });
  contenido.addEventListener('touchmove', (e) => {
    if (!dedo?.desdeContenido) return;
    if (!e.cancelable || e.touches.length !== 1) return soltar(e.timeStamp, true);
    const t = e.touches[0];
    if (mover(t.clientX, t.clientY, e.timeStamp)) e.preventDefault();
  }, { passive: false });
  for (const evento of ['touchend', 'touchcancel']) {
    contenido.addEventListener(evento, (e) => {
      if (dedo?.desdeContenido) soltar(e.timeStamp, evento === 'touchcancel');
    }, { passive: true });
  }
  function ajustarAlGirar() {
    dedo = null;
    cancelAnimationFrame(fotograma); fotograma = 0;
    fijar(destinoPendiente || (ampliada() ? 'arriba' : 'media'));
  }
  addEventListener('resize', ajustarAlGirar);
  dialogo.addEventListener('close', () => {
    removeEventListener('resize', ajustarAlGirar);
    cancelAnimationFrame(fotograma);
    animacion?.cancel();
  }, { once: true });
  cabecera.addEventListener('click', (e) => {
    if (!omitirClic || !e.detail) return;
    e.preventDefault(); e.stopImmediatePropagation();
  }, true);
  tirador.addEventListener('focus', etiquetar);
  tirador.addEventListener('click', () => {
    if (destinoPendiente === 'cierre') return;
    const reducida = destinoPendiente ? destinoPendiente === 'media' : !ampliada();
    const actual = preparar();
    asentar(reducida ? (posiciones.media - posiciones.arriba > 1 ? 'arriba' : 'cierre') : 'media', actual);
  });
  etiquetar();
  if (movil() && !reducir.matches) asentar('media', preparar() + 38);
}
function filasHorario(p) {
  const dias = p.calendario?.dias?.slice(0, 7) || [];
  if (!dias.some(d => d.horas || d.estado === 'discrepa')) return '';
  return `<table class="tabla"><tbody>${dias.map(({ dia, horas, estado }, i) => {
    const hora = horas?.length ? horas.join(' · ') : horas ? 'Sin misa publicada para este día' : 'No consta';
    return `<tr${i === 0 ? ' class="es-hoy"' : ''}><th scope="row">${D.DIAS[dia.getUTCDay()]} ${dia.getUTCDate()}/${dia.getUTCMonth() + 1}</th><td${horas?.length ? '' : ' class="no"'}>${estado === 'discrepa' ? `${horas?.length ? esc(hora) + ' · ' : ''}Por confirmar` : esc(hora)}${estado === 'orientativo' && horas?.length ? '<small>Orientativo</small>' : ''}</td></tr>`;
  }).join('')}</tbody></table>`;
}
const esEnlaceEmber = (u) => /^https?:\/\/(?:ember\.dpgu\.me|ember-mass-times\.dpgu\.workers\.dev)(?:[/:?#]|$)/i.test(u || '');
const enlaceFuente = ({ fu, u }) => fu === 'Ember' || !/^https:\/\//i.test(u || '') || esEnlaceEmber(u) ? esc(fu) : `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(fu)}</a>`;
const fechaLectura = (f) => new Date(f).toLocaleDateString('es-ES');
function horariosConsultados(p) {
  if (p.mio) return `<p class="em-nota">Horario apuntado por ti el ${esc(fecha(p.cm))}.</p>`;
  const d = p.calendario?.dias?.find(x => x.estado === 'discrepa') ||
    p.x || p.calendario?.dias?.find(x => x.otras?.length);
  if (!d?.otras?.length) return '';
  const c = d.dia instanceof Date ? d.dia : p.calendario.dias[d.i].dia;
  const alternativas = d.otras;
  return `<section class="horarios-consultados"><h4>Horarios consultados para el ${c.getUTCDate()}/${c.getUTCMonth() + 1}</h4>
    <ul>${alternativas.map(({ fuente, horas, edad, parcial }) => `<li>${enlaceFuente(fuente)} · ${esc(horas.length ? horas.join(' · ') : 'Indica que no hay misa')}${parcial ? ' · horario parcial' : ''}${edad > 365 ? ' · publicación antigua' : ''}${fuente.c ? `<small>Fecha indicada por la fuente ${esc(fecha(fuente.c))}</small>` : ''}${fuente.consultada ? `<small>Consultado el ${esc(fechaLectura(fuente.consultada))}</small>` : ''}</li>`).join('')}</ul></section>`;
}
function horarioFicha(p, tb, pendiente = false, incompleta = false) {
  const cita = p.x;
  const hoy = p.calendario?.dias?.[0];
  const diverge = hoy?.estado === 'discrepa' || cita?.estado === 'discrepa';
  const rotulo = cita?.estado === 'orientativo' ? 'Horario orientativo' : cita?.hueco ? 'Próximo horario disponible' : 'Próximo horario publicado';
  const proxima = cita && (cita.estado !== 'discrepa' || !diverge)
    ? `<p class="em-nota"><b>${rotulo}</b><br>${cuando(cita)}, ${esc(cita.h)}</p>` : '';
  const contraste = diverge ? '<p class="em-nota"><b>Horario por confirmar.</b> Las fuentes publican horas distintas para el mismo día.</p>' : '';
  const sin = tb ? '' : !pendiente ? `<p class="em-nota">No hay un horario verificable en las fuentes disponibles. ${p.tel ? 'Puedes llamar a la parroquia.' : ''}</p>` : '';
  const estadoFuentes = pendiente ? '<p class="em-nota">Consultando horarios de esta iglesia…</p>' :
    incompleta ? '<p class="em-nota">Algunas fuentes no han respondido.</p>' : '';
  return { titulo: 'Misas', contenido: `${proxima}${contraste}${tb}${sin}${estadoFuentes}${horariosConsultados(p)}` };
}

function abreP(id, seleccionada = null) {
  let p = buscaP(id) || seleccionada; if (!p) return;
  p = conHorarioVisible(p);
  const tb = filasHorario(p), es = guardadas.some((g) => tieneId(p, g.id));
  const resultado = p;
  const pendiente = !p.mio && navigator.onLine !== false && !consultasDeFicha.has(p.id);
  const horario = horarioFicha(p, tb, pendiente);
  hoja(p.n, `<p class="dir"><span data-dir>${esc(p.d || (p.v ? p.v : 'Buscando la dirección…'))}</span>${p.tel ? `<small>Teléfono ${esc(p.tel)}</small>` : '<small>Teléfono: no consta</small>'}${p.k != null ? `<small>A ${dist(p.k)} de ti</small>` : ''}${p.sin ? '<small>El mapa no indica si es católica.</small>' : ''}</p>
    <div class="tres"><a data-ruta href="${esc(rutaA(p))}" target="_blank" rel="noopener">${emi('ruta')}Cómo llegar</a>${p.tel ? `<a href="tel:${esc(nTel(p))}">${emi('tel')}Llamar</a>` : `<a href="${esc(enMapa(p))}" target="_blank" rel="noopener">${emi('tel')}Buscar teléfono</a>`}<button type="button" data-guarda aria-pressed="${es}">${emi('marca')}<span>${es ? 'Guardada' : 'Guardar'}</span></button></div>
    <h3 data-titulo-horario>${horario.titulo}</h3><div data-horario-ficha aria-live="polite">${horario.contenido}</div>
    <a class="em-enlace" href="${esc(enRed(p))}" target="_blank" rel="noopener">Buscar el horario en internet${emi('der')}</a>${p.web && !esEnlaceEmber(p.web) ? `<a class="em-enlace" href="${esc(p.web)}" target="_blank" rel="noopener">Web de la parroquia${emi('der')}</a>` : ''}<button type="button" class="em-enlace" data-edita>${tb ? 'Corregir el horario' : 'Apuntar el horario'}${emi('lapiz')}</button>`, async (d, q) => {
    q('[data-guarda]').onclick = (e) => { const b = e.currentTarget, i = guardadas.findIndex((g) => tieneId(p, g.id)); if (i >= 0) guardadas.splice(i, 1); else { const { k, x, y, calendario, discrepan, mio, cm, miId, ...g } = p; guardadas.push(g); } guarda('guardadas', guardadas); b.setAttribute('aria-pressed', i < 0); b.lastChild.textContent = i < 0 ? 'Guardada' : 'Guardar'; if (vista === 'guardadas') pinta(); };
    q('[data-edita]').onclick = () => edita(p);
    q('[data-ruta]').onclick = (e) => { e.currentTarget.href = rutaA(p); };
    if (pendiente) compruebaHorario(resultado).then(({ templos, incompleta }) => {
      const actual = D.completaTemplo(resultado, templos);
      if (D.conHorario(actual)) {
        if (consultasDeFicha.size >= 24) consultasDeFicha.delete(consultasDeFicha.keys().next().value);
        consultasDeFicha.set(resultado.id, { templo: actual, fecha: Date.now() });
        d.addEventListener('close', repintaDistancias, { once: true });
      }
      if (!d.open) return;
      p = conHorarioVisible(actual);
      const tabla = filasHorario(p);
      const horario = horarioFicha(p, tabla, false, incompleta);
      q('[data-titulo-horario]').textContent = horario.titulo;
      q('[data-horario-ficha]').innerHTML = horario.contenido;
      q('[data-edita]').firstChild.textContent = tabla ? 'Corregir el horario' : 'Apuntar el horario';
    });
    if (!p.d) { const c = lee('dir', {}); let t = c[id]; if (!t) try { const a = (await pideNominatim('reverse', { format: 'jsonv2', zoom: 18, 'accept-language': 'es', lat: p.la, lon: p.lo })).address || {}, v = a.village || a.town || a.city || a.municipality || ''; t = [[a.road || a.pedestrian || a.square, a.house_number].filter(Boolean).join(', '), [a.postcode, v].filter(Boolean).join(' ')].filter(Boolean).join(', '); if (t) { c[id] = t; guarda('dir', c); } } catch {} const s = q('[data-dir]'); if (s) s.textContent = t ? t + ' (aproximada)' : p.v || 'Dirección: no consta'; }
  }, { deslizable: true });
}
function ajustaVentanaHorario(dialogo, contenido) {
  const visual = window.visualViewport;
  const escucha = new AbortController();
  const opciones = { signal: escucha.signal };
  let fotograma = 0, altoAnterior = 0, mostrarCampo = false;

  function mide() {
    fotograma = 0;
    const alto = Math.floor(visual?.height || innerHeight);
    const hueco = Math.max(0, Math.ceil(innerHeight - alto - (visual?.offsetTop || 0)));
    dialogo.style.setProperty('--horario-vista', `${alto}px`);
    dialogo.style.setProperty('--horario-hueco', `${hueco}px`);
    const ajustarCampo = mostrarCampo || alto < altoAnterior;
    altoAnterior = alto;
    mostrarCampo = false;
    if (!ajustarCampo) return;

    const entrada = contenido.querySelector('input:focus');
    if (!entrada) return;
    const campo = entrada.getBoundingClientRect();
    const zona = contenido.getBoundingClientRect();
    const margen = 8;
    if (campo.top < zona.top + margen) contenido.scrollTop += campo.top - zona.top - margen;
    else if (campo.bottom > zona.bottom - margen) contenido.scrollTop += campo.bottom - zona.bottom + margen;
  }
  function programa() {
    if (!fotograma) fotograma = requestAnimationFrame(mide);
  }
  function revelaCampo() {
    mostrarCampo = true;
    programa();
  }
  visual?.addEventListener('resize', programa, opciones);
  visual?.addEventListener('scroll', programa, opciones);
  window.addEventListener('resize', programa, opciones);
  contenido.addEventListener('focusin', revelaCampo, opciones);
  dialogo.addEventListener('close', () => {
    escucha.abort();
    cancelAnimationFrame(fotograma);
  }, { once: true });
  mide();
  return revelaCampo;
}

function edita(p) {
  const id = p.miId || p.id, orden = [1, 2, 3, 4, 5, 6, 0];
  const t = p.mio || Object.fromEntries((p.calendario?.dias || []).slice(0, 7).filter(d => d.estado === 'publicado').map(({ dia, horas }) => [dia.getUTCDay(), horas]));
  const formulario = `<form id="formulario-horario">
    <p class="em-nota horario-ayuda">${esc(p.n)}. Escribe las horas separadas por comas, por ejemplo 10:30, 19:30. Deja vacío el día sin misa.</p>
    ${orden.map(i => `<label class="campo"><span>${i ? D.DIAS[i] : 'Domingo y festivos'}</span><input data-dia="${i}" value="${esc((t[i] || []).join(', '))}" autocomplete="off" enterkeyhint="next" placeholder="Sin misa"></label>`).join('')}
    <button type="button" class="em-enlace" data-copia>Repetir el lunes hasta el viernes</button>
    <label class="campo"><span>Teléfono</span><input data-tel type="tel" value="${esc(p.tel || '')}" autocomplete="off" enterkeyhint="done"></label>
    <p class="em-nota">Se guarda solo en este dispositivo.</p>
    ${mios[id] ? '<button type="button" class="em-enlace" data-borra>Quitar mi horario</button>' : ''}
  </form>`;
  const pie = `<div class="horario-acciones">
    <p class="em-nota" role="status" data-m hidden></p>
    <button type="submit" class="em-principal" form="formulario-horario">Guardar</button>
  </div>`;
  hoja('Horario de misas', formulario, (d, q) => {
    const form = q('#formulario-horario');
    const campos = Array.from(form.querySelectorAll('input'));
    const mensaje = q('[data-m]');
    const revelaCampo = ajustaVentanaHorario(d, q('.em-contenido'));
    const avisa = texto => { mensaje.textContent = texto; mensaje.hidden = !texto; };

    form.addEventListener('keydown', e => {
      if (e.key !== 'Enter' || e.isComposing || !campos.includes(e.target)) return;
      e.preventDefault();
      const siguiente = campos[campos.indexOf(e.target) + 1];
      if (siguiente) siguiente.focus({ preventScroll: true });
      else e.target.blur();
    });
    form.addEventListener('input', ({ target }) => {
      if (!target.matches('[aria-invalid]')) return;
      target.removeAttribute('aria-invalid');
      avisa('');
    });
    q('[data-copia]').onclick = () => {
      for (const i of [2, 3, 4, 5]) q(`[data-dia="${i}"]`).value = q('[data-dia="1"]').value;
    };

    function aplica(cambios) {
      if (!guarda('mios', cambios)) { avisa('No se ha podido guardar en este dispositivo.'); return; }
      mios = cambios;
      d.close();
      pinta();
      abreP(p.id);
    }
    form.onsubmit = e => {
      e.preventDefault();
      const horarios = {};
      let invalido;
      for (const i of orden) {
        const entrada = q(`[data-dia="${i}"]`);
        horarios[i] = D.horas(entrada.value);
        entrada.removeAttribute('aria-invalid');
        if (entrada.value.trim() && !horarios[i].length) invalido ||= entrada;
      }
      if (invalido) {
        invalido.setAttribute('aria-invalid', 'true');
        avisa('Hay una hora que no se entiende. Escríbela así: 19:30');
        invalido.focus({ preventScroll: true });
        revelaCampo();
        return;
      }
      const fecha = new Date(), tel = q('[data-tel]').value.trim();
      const hayHoras = orden.some(i => horarios[i].length);
      const cambios = { ...mios };
      if (hayHoras || tel) {
        cambios[id] = { ...(hayHoras ? { t: horarios } : {}), tel, c: `${fecha.getFullYear()}-${fecha.getMonth() + 1}-${fecha.getDate()}` };
      } else delete cambios[id];
      aplica(cambios);
    };
    q('[data-borra]')?.addEventListener('click', () => {
      const cambios = { ...mios };
      delete cambios[id];
      aplica(cambios);
    });
  }, { clase: 'edicion-horario', pie });
}
const selector = (n, tit, v, L) => `<div class="em-selector" role="group" aria-label="${tit}" data-s="${n}">${L.map(([x, t]) => `<button type="button" data-v="${x}" aria-pressed="${x === v}">${t}</button>`).join('')}</div>`;

// El mensaje y su espaciado se cargan desde el mismo archivo.
const opcionesVersion = { nombre: 'Misas cerca', version: VERSION, mensaje: 'INSTALAR' };
const abrirVersion = () => import('./actualizaciones.js').then(({ abrirActualizaciones }) => {
  abrirActualizaciones({ ...opcionesVersion, registro: reg });
}).catch(() => hoja('Actualizaciones', '<p class="em-nota" role="status">No se pudo comprobar la versión. Revisa la conexión.</p>'));

const H = {
  aa: () => hoja('Fondo y mapas', `<h3>Fondo</h3><div class="em-fondos" role="group" aria-label="Fondo">${[['auto', 'Auto'], ['blanco', 'Blanco'], ['claro', 'Claro'], ['noche', 'Noche']].map(([f, t]) => `<button type="button" data-f="${f}"><span aria-hidden="true" data-muestra="${f}"></span>${t}</button>`).join('')}</div><h3>Abrir «Cómo llegar» con</h3>${selector('mapas', 'Mapas', aj.mapas, [['auto', 'Auto'], ['apple', 'Apple'], ['google', 'Google']])}<button type="button" class="em-principal" data-cierra>Listo</button>`, (d) => {
    const m = () => d.querySelectorAll('[data-f]').forEach((b) => { const s = b.dataset.f === aj.fondo; b.setAttribute('aria-pressed', s); b.firstChild.innerHTML = s ? emi('visto') : 'Aa'; }); m();
    d.addEventListener('click', (e) => { const b = e.target.closest('[data-f],[data-v]'); if (!b) return; if (b.dataset.f) { aj.fondo = b.dataset.f; m(); } else { aj.mapas = b.dataset.v; [...b.parentNode.children].forEach((x) => x.setAttribute('aria-pressed', x === b)); } guarda('ajustes', aj); ponFondo(); }); d.addEventListener('close', () => pinta()); }),
  fuentes: () => hoja('De dónde salen los horarios', `<h3>Parroquias y diócesis</h3><p class="em-nota">La app contrasta los horarios por iglesia y por día. Tiene en cuenta la vigencia, la fecha publicada y las diferencias entre fuentes. La lectura automática de Toledo se actualiza a partir del directorio de la Archidiócesis. Las webs parroquiales compatibles se consultan al buscar. Las fichas indican qué horarios se han podido comparar.</p><h3>Ember y OpenStreetMap</h3><p class="em-nota"><a href="https://ember.dpgu.me/app/" target="_blank" rel="noopener">Ember</a> aporta horarios de misa. OpenStreetMap aporta ubicaciones y, cuando están publicados, horarios orientativos.</p><p class="em-nota">© colaboradores de <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> (ODbL).</p><h3>Tu ubicación</h3><p class="em-nota">Las distancias se calculan en este dispositivo. Al buscar cerca de ti se consulta a los proveedores con tu ubicación redondeada a unos 100 metros. Al buscar por localidad los proveedores reciben la zona elegida. <a href="https://operations.osmfoundation.org/policies/nominatim/" target="_blank" rel="noopener">Nominatim</a> consulta nombres, localidades y direcciones cuando pulsas Buscar.</p><h3>Tu horario</h3><p class="em-nota">Puedes apuntar un horario para consultarlo en este dispositivo.</p><button type="button" class="em-principal" data-cierra>Listo</button>`),
  instalar: () => hoja('Instalación y uso sin conexión', `<h3>En iPhone y iPad</h3><p class="em-nota">Abre esta página en Safari, toca Compartir y elige «Añadir a pantalla de inicio».</p><h3>En Android</h3><p class="em-nota">En el menú de Chrome, elige «Instalar aplicación».</p><h3>Sin conexión</h3><p class="em-nota">Puedes consultar la última zona cercana, la última localidad buscada y tus parroquias guardadas. Para buscar en otro sitio hace falta internet.</p><button type="button" class="em-principal" data-cierra>Listo</button>`),
  version: abrirVersion,
};
document.addEventListener('click', (e) => {
  const x = e.target.closest('[data-gps],[data-origen],[data-lejos],[data-orden],[data-p],[data-hoja],[data-sitio],[data-mapa-iglesias]'); if (!x || x.closest('dialog')) return; const d = x.dataset;
  if ('mapaIglesias' in d) ve('mapa');
  else if ('gps' in d) localiza();
  else if ('origen' in d) esVistaCerca() ? localiza() : actualizaOrigen({ solicitar: true });
  else if ('lejos' in d) localiza(false, { 5: 12, 12: 25 }[zonaCerca.radio] || 50);
  else if (d.orden) {
    aj.orden = d.orden;
    guarda('ajustes', aj);
    if (d.orden === 'hora') muestraAvisoGps = false;
    if (d.orden === 'distancia' && !origenCerca()) localiza();
    else pinta();
  } else if (d.p) abreP(d.p); else if (d.hoja) H[d.hoja](); else if ('sitio' in d && consulta.lugares[Number(d.sitio)]) {
    seleccionaLocalidad(consulta.lugares[Number(d.sitio)].lugar);
  }
});
document.addEventListener('change', (e) => { if (e.target.matches('[data-des]')) { aj.desenfoque = e.target.checked; guarda('ajustes', aj); ponFondo(); } });

// Evita el zoom de página de WebKit. Leaflet sigue recibiendo los gestos táctiles.
for (const evento of ['gesturestart', 'gesturechange']) {
  document.addEventListener(evento, (e) => e.preventDefault(), { passive: false });
}

/* ---------- fondo, versión y arranque ---------- */
const oscuro = matchMedia('(prefers-color-scheme: dark)');
function ponFondo() { const f = aj.fondo === 'auto' ? (oscuro.matches ? 'noche' : 'blanco') : aj.fondo; raiz.classList.remove('blanco', 'claro', 'noche'); raiz.classList.add(f); raiz.toggleAttribute('data-em-desenfoque', !!aj.desenfoque); $('meta[name=color-scheme]').content = f === 'noche' ? 'dark' : 'light'; if (!$('#misal')) $('meta[name=theme-color]').content = { noche: '#12302f', claro: '#e3efe4', blanco: '#dff4f2' }[f]; }
// Al salir, iOS fotografía la app en claro y en oscuro. Solo cuenta el tema que queda con la app a la vista.
let oscuroPuesto = oscuro.matches, esperaFondo = 0;
function revisaFondo() {
  clearTimeout(esperaFondo);
  if (document.hidden) return;
  esperaFondo = setTimeout(() => {
    if (document.hidden || oscuro.matches === oscuroPuesto) return;
    oscuroPuesto = oscuro.matches;
    const fijo = document.createElement('style'); fijo.textContent = '*,*::before,*::after{transition:none!important}';
    document.head.append(fijo); ponFondo(); setTimeout(() => fijo.remove(), 200);
  }, 120);
}
oscuro.addEventListener('change', revisaFondo);
document.addEventListener('visibilitychange', revisaFondo);
let reg = null;
if ('serviceWorker' in navigator && isSecureContext) {
  navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' }).then(async registro => {
    reg = registro;
    const { vigilarActualizaciones } = await import('./actualizaciones.js');
    vigilarActualizaciones(registro, opcionesVersion);
  }).catch(() => {});
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden) return;
  // Rehacer la página solo si ha cambiado algo: volver a crear los botones se ve como un parpadeo.
  if (!$('dialog[open]') && vista !== 'buscar' && (!V[vista] || V[vista]() !== pintado)) pinta();
  if (esVistaCerca()) actualizaCerca(true);
  else actualizaOrigen({ forzar: true });
});
setInterval(() => {
  if (document.hidden || zonaCerca.estado || vista !== 'inicio' || !zonaCerca.lugar || $('dialog[open]')) return;
  pinta();
  if (!origenCerca()) actualizaCerca();
}, 6e4);
Cristal.monta(PEST.map(([k, n, t]) => `<a href="#${k === 'inicio' ? '' : k}" data-tab="${k}" draggable="false">${ico(n)}<span>${t}</span></a>`).join(''), (i) => ve(PEST[i][0]));
ponFondo();
queueMicrotask(() => {
  if (ruta() !== 'buscar' || vista !== 'buscar') pinta();
  if (esVistaCerca()) localiza(true);
  else actualizaOrigen({ solicitar: true });
  setTimeout(() => { $('#marca-inicial')?.classList.add('salida'); setTimeout(() => $('#marca-inicial')?.remove(), 390); }, Math.max(0, 800 - (performance.now() - (window.comienzo || 0))));
});
})();

(() => {
// Con el teclado abierto, el iPhone mueve la ventana entera en vez de la lista y parece atascada.
// Como en las apps del sistema: al arrastrar, el buscador suelta el teclado y la lista se desplaza.
const esBuscador = e => e?.matches?.('input,textarea') && !e.closest('campo-buscador') &&
  (e.type === 'search' || e.enterKeyHint === 'search' || !!e.closest('[role=search]'));
let inicio = null;
addEventListener('touchstart', e => {
  const campo = document.activeElement, t = e.touches[0];
  inicio = e.touches.length === 1 && esBuscador(campo) ? { x: t.clientX, y: t.clientY, a: e.timeStamp, dentro: e.target === campo } : null;
}, { capture: true, passive: true });
addEventListener('touchmove', e => {
  if (!inicio) return;
  const t = e.touches[0], dx = Math.abs(t.clientX - inicio.x), dy = Math.abs(t.clientY - inicio.y);
  if (Math.max(dx, dy) < 9) return;
  // Dentro del campo, un gesto lento o de lado mueve el cursor.
  const cerrar = dy > dx && !(inicio.dentro && e.timeStamp - inicio.a > 350);
  inicio = null;
  if (cerrar && esBuscador(document.activeElement)) document.activeElement.blur();
}, { capture: true, passive: true });
})();
(() => {
// Con una ventana o un buscador abiertos, la página de detrás no se mueve. El iPhone le pasa
// el gesto cuando lo que se toca no puede desplazarse más en ese sentido.
const CAPAS = 'dialog[open],.pantalla-busqueda,.bq-activa,#misal';
const capaAbierta = nodo => {
  const capas = [...document.querySelectorAll(CAPAS)].filter(c => c.getClientRects().length);
  // La última ventana modal queda por encima de todo lo demás.
  return capas.filter(c => c.matches('dialog')).pop() || capas.find(c => c.contains(nodo));
};
function puedeMoverse(nodo, capa, dx, dy) {
  const vertical = Math.abs(dy) >= Math.abs(dx), d = vertical ? dy : dx;
  for (let n = nodo; n && capa.contains(n); n = n.parentElement) {
    const queda = vertical ? n.scrollHeight - n.clientHeight : n.scrollWidth - n.clientWidth;
    if (queda < 2) continue;
    const e = getComputedStyle(n);
    if (!/auto|scroll/.test(vertical ? e.overflowY : e.overflowX)) continue;
    const s = vertical ? n.scrollTop : n.scrollLeft;
    if (d > 0 ? s > 0 : s < queda - 1) return true;
  }
  return false;
}
let gesto = null;
addEventListener('touchstart', e => {
  const t = e.touches[0], nodo = e.target, capa = e.touches.length === 1 && nodo.closest && capaAbierta(nodo);
  gesto = capa && !nodo.closest('input[type=range]')
    ? { x: t.clientX, y: t.clientY, a: e.timeStamp, nodo, capa, campo: nodo === document.activeElement && nodo.matches('input,textarea') } : null;
}, { capture: true, passive: true });
addEventListener('touchmove', e => {
  if (!gesto) return;
  const t = e.touches[0], dx = t.clientX - gesto.x, dy = t.clientY - gesto.y;
  if (!dx && !dy) return;
  // Mantener pulsado el campo mueve el cursor.
  if (gesto.campo && e.timeStamp - gesto.a > 350 || puedeMoverse(gesto.nodo, gesto.capa, dx, dy)) gesto = null;
  else if (e.cancelable) e.preventDefault();
}, { capture: true, passive: false });
})();

;(() => {
// El campo que se pasa al componente sigue siendo un control de texto del navegador.
const plantilla = document.createElement('template');
plantilla.innerHTML = `
  <style>
    :host { display: block; flex: 1; min-inline-size: 0; color: var(--buscador-tinta); }
    .campo {
      display: flex; align-items: center; min-block-size: 46px; border-radius: 24px;
      border: 1px solid var(--buscador-borde);
      background: linear-gradient(160deg, var(--buscador-luz), transparent 78%), var(--buscador-cristal);
      -webkit-backdrop-filter: blur(18px) saturate(135%);
      backdrop-filter: blur(18px) saturate(135%);
    }
    :host(:focus-within) .campo { border-color: var(--buscador-foco); }
    .lupa {
      flex: none; inline-size: 18px; block-size: 18px; margin-inline: 14px 9px;
      fill: none; stroke: var(--buscador-suave); stroke-width: 1.8;
    }
    button {
      display: grid; place-items: center; flex: none; inline-size: 44px; block-size: 44px;
      background: transparent; color: var(--buscador-suave); border: 0; border-radius: 50%;
      padding: 0; cursor: pointer; touch-action: manipulation; -webkit-tap-highlight-color: transparent;
    }
    button:disabled { visibility: hidden; }
    button:focus-visible { outline: 2px solid var(--buscador-foco); outline-offset: -4px; }
    button:active { opacity: .6; }
    button svg { inline-size: 20px; block-size: 20px; fill: currentColor; }
  </style>
  <div class="campo" part="campo">
    <svg aria-hidden="true" class="lupa" viewBox="0 0 24 24" stroke-linecap="round">
      <circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.4 15.4 4.1 4.1"/>
    </svg>
    <slot></slot>
    <button type="button" aria-label="Borrar búsqueda" disabled>
      <svg aria-hidden="true" viewBox="0 0 20 20"><path fill-rule="evenodd" d="M10 1.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM7.3 6.2l2.7 2.7 2.7-2.7 1.1 1.1-2.7 2.7 2.7 2.7-1.1 1.1-2.7-2.7-2.7 2.7-1.1-1.1 2.7-2.7-2.7-2.7 1.1-1.1Z"/></svg>
    </button>
  </div>`;

class CampoBuscador extends HTMLElement {
  #campo;
  #borrar;
  #eventos;
  #observador;
  #cuadro = 0;

  constructor() {
    super();
    const raiz = this.attachShadow({ mode: 'open' });
    raiz.append(plantilla.content.cloneNode(true));
    this.#borrar = raiz.querySelector('button');
    this.#borrar.addEventListener('pointerdown', (e) => {
      if (document.activeElement === this.#campo) e.preventDefault();
    });
    this.#borrar.addEventListener('click', () => this.#limpiar());
    raiz.querySelector('slot').addEventListener('slotchange', () => this.#conectarCampo());
    this.addEventListener('focusin', this.#actualizar);
    this.addEventListener('input', (e) => {
      if (e.target !== this.#campo) return;
      const lista = this.#lista();
      if (lista) lista.scrollTop = 0;
      this.#actualizar();
    });
  }

  connectedCallback() {
    this.#eventos = new AbortController();
    const opciones = { passive: true, signal: this.#eventos.signal };
    window.addEventListener('resize', this.#medir, opciones);
    window.visualViewport?.addEventListener('resize', this.#medir, opciones);
    window.visualViewport?.addEventListener('scroll', this.#medir, opciones);
    this.#conectarCampo();
  }

  disconnectedCallback() {
    this.#eventos?.abort();
    this.#observador?.disconnect();
    cancelAnimationFrame(this.#cuadro);
    this.#cuadro = 0;
  }

  #conectarCampo() {
    if (!this.isConnected) return;
    this.#observador?.disconnect();
    this.#campo = this.querySelector(':scope > input[type="search"], :scope > textarea');
    if (this.#campo) {
      this.#observador = new MutationObserver(this.#actualizar);
      this.#observador.observe(this.#campo, { attributes: true, attributeFilter: ['value', 'disabled', 'readonly'] });
    }
    this.#actualizar();
  }

  #lista() {
    return this.closest('[data-buscador]')?.querySelector(':scope > [data-buscador-resultados]');
  }

  #actualizar = () => {
    const campo = this.#campo;
    this.#borrar.disabled = !campo?.value || campo.disabled || campo.readOnly;
    this.#medir();
  };

  #medir = () => {
    if (this.#cuadro) return;
    this.#cuadro = requestAnimationFrame(() => {
      this.#cuadro = 0;
      const lista = this.#lista();
      if (!lista || !lista.getClientRects().length) return;
      const ventana = window.visualViewport;
      if (ventana && Math.abs(ventana.scale - 1) > 0.01) return;
      const borde = ventana ? ventana.height + ventana.offsetTop : window.innerHeight;
      const teclado = !!ventana && window.innerHeight - ventana.height > 100;
      lista.toggleAttribute('data-buscador-teclado', teclado);
      const alto = Math.floor(borde - lista.getBoundingClientRect().top);
      lista.style.setProperty('--buscador-alto', `${alto}px`);
    });
  };

  #limpiar() {
    const campo = this.#campo;
    if (!campo?.value || campo.disabled || campo.readOnly) return;
    // El setter nativo también activa el onChange de las entradas controladas por React.
    Object.getOwnPropertyDescriptor(Object.getPrototypeOf(campo), 'value').set.call(campo, '');
    campo.focus({ preventScroll: true });
    campo.dispatchEvent(new Event('input', { bubbles: true }));
  }
}

if (!customElements.get('campo-buscador')) customElements.define('campo-buscador', CampoBuscador);

})();

;(() => {
// La hoja del sistema puede volver a la misma página sin recargarla.
// Renovar únicamente la capa vacía, sin mover el documento ni el foco.
function protegerBorde() {
  const borde = document.getElementById('color-estado');
  if (!borde || getComputedStyle(borde).position !== 'fixed') return;

  let pendiente = false;
  function renovar() {
    if (pendiente || document.hidden) return;
    pendiente = true;
    requestAnimationFrame(() => {
      // Un diálogo modal está por encima de cualquier z-index del documento.
      const capas = [borde, ...document.querySelectorAll('dialog[open] > .color-estado-dialogo')];
      for (const capa of capas) capa.style.height = '13px';
      requestAnimationFrame(() => {
        for (const capa of capas) capa.style.removeProperty('height');
        pendiente = false;
      });
    });
  }

  window.addEventListener('focus', renovar);
  window.addEventListener('pageshow', renovar);
  window.visualViewport?.addEventListener('resize', renovar);
  document.addEventListener('visibilitychange', renovar);
  document.addEventListener('close', renovar, true);
  function volverDeArchivo(evento) {
    if (evento.target.matches?.('input[type="file"]')) renovar();
  }
  document.addEventListener('change', volverDeArchivo, true);
  document.addEventListener('cancel', volverDeArchivo, true);

  // Un enlace download no tiene evento de cierre. Si iPadOS mantiene la
  // ventana activa, renovar también al primer toque tras guardar o cancelar.
  document.addEventListener('click', (evento) => {
    if (!evento.target.closest?.('a[download], input[type="file"]')) return;
    renovar();
    window.addEventListener('pointerdown', renovar, { capture: true, once: true, passive: true });
  }, true);
}

protegerBorde();

})();
