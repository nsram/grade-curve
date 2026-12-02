'use strict';
var $p;
var $fileLevelThis = this;
var $getOwnPropertyDescriptors = (Object.getOwnPropertyDescriptors || (() => {
  var ownKeysFun;
  if ((((typeof Reflect) !== "undefined") && Reflect.ownKeys)) {
    ownKeysFun = Reflect.ownKeys;
  } else {
    var getOwnPropertySymbols = (Object.getOwnPropertySymbols || ((o) => []));
    ownKeysFun = ((o) => Object.getOwnPropertyNames(o).concat(getOwnPropertySymbols(o)));
  }
  return ((o) => {
    var ownKeys = ownKeysFun(o);
    var descriptors = ({});
    var len = (ownKeys.length | 0);
    var i = 0;
    while ((i !== len)) {
      var key = ownKeys[i];
      Object.defineProperty(descriptors, key, ({
        "configurable": true,
        "enumerable": true,
        "writable": true,
        "value": Object.getOwnPropertyDescriptor(o, key)
      }));
      i = ((i + 1) | 0);
    }
    return descriptors;
  });
})());
var $L0;
function $Char(c) {
  this.c = c;
}
$p = $Char.prototype;
$p.toString = (function() {
  return String.fromCharCode(this.c);
});
function $noIsInstance(arg0) {
  throw new TypeError("Cannot call isInstance() on a Class representing a JS trait/object");
}
function $objectClone(arg0) {
  return Object.create(Object.getPrototypeOf(arg0), $getOwnPropertyDescriptors(arg0));
}
function $objectOrArrayClone(arg0) {
  return (arg0.$classData.Z ? arg0.O() : $objectClone(arg0));
}
function $objectGetClass(arg0) {
  switch ((typeof arg0)) {
    case "string": {
      return $d_T.l();
    }
    case "number": {
      if ($isInt(arg0)) {
        if ((((arg0 << 24) >> 24) === arg0)) {
          return $d_jl_Byte.l();
        } else if ((((arg0 << 16) >> 16) === arg0)) {
          return $d_jl_Short.l();
        } else {
          return $d_jl_Integer.l();
        }
      } else if ($isFloat(arg0)) {
        return $d_jl_Float.l();
      } else {
        return $d_jl_Double.l();
      }
    }
    case "boolean": {
      return $d_jl_Boolean.l();
    }
    case "undefined": {
      return $d_jl_Void.l();
    }
    default: {
      if ((arg0 instanceof $c_RTLong)) {
        return $d_jl_Long.l();
      } else if ((arg0 instanceof $Char)) {
        return $d_jl_Character.l();
      } else if ((!(!(arg0 && arg0.$classData)))) {
        return arg0.$classData.l();
      } else {
        return null;
      }
    }
  }
}
function $objectClassName(arg0) {
  switch ((typeof arg0)) {
    case "string": {
      return "java.lang.String";
    }
    case "number": {
      if ($isInt(arg0)) {
        if ((((arg0 << 24) >> 24) === arg0)) {
          return "java.lang.Byte";
        } else if ((((arg0 << 16) >> 16) === arg0)) {
          return "java.lang.Short";
        } else {
          return "java.lang.Integer";
        }
      } else if ($isFloat(arg0)) {
        return "java.lang.Float";
      } else {
        return "java.lang.Double";
      }
    }
    case "boolean": {
      return "java.lang.Boolean";
    }
    case "undefined": {
      return "java.lang.Void";
    }
    default: {
      if ((arg0 instanceof $c_RTLong)) {
        return "java.lang.Long";
      } else if ((arg0 instanceof $Char)) {
        return "java.lang.Character";
      } else if ((!(!(arg0 && arg0.$classData)))) {
        return arg0.$classData.N;
      } else {
        return null.jy();
      }
    }
  }
}
function $dp_compareTo__O__I(instance, x0) {
  switch ((typeof instance)) {
    case "string": {
      return $f_T__compareTo__O__I(instance, x0);
    }
    case "number": {
      return $f_jl_Double__compareTo__O__I(instance, x0);
    }
    case "boolean": {
      return $f_jl_Boolean__compareTo__O__I(instance, x0);
    }
    default: {
      if ((instance instanceof $c_RTLong)) {
        return $f_jl_Long__compareTo__O__I(instance, x0);
      } else if ((instance instanceof $Char)) {
        return $f_jl_Character__compareTo__O__I($uC(instance), x0);
      } else {
        return instance.hq(x0);
      }
    }
  }
}
function $dp_compareTo__T__I(instance, x0) {
  if (((typeof instance) === "string")) {
    return $f_T__compareTo__T__I(instance, x0);
  } else {
    return instance.jq(x0);
  }
}
function $dp_equals__O__Z(instance, x0) {
  switch ((typeof instance)) {
    case "string": {
      return $f_T__equals__O__Z(instance, x0);
    }
    case "number": {
      return $f_jl_Double__equals__O__Z(instance, x0);
    }
    case "boolean": {
      return $f_jl_Boolean__equals__O__Z(instance, x0);
    }
    case "undefined": {
      return $f_jl_Void__equals__O__Z(instance, x0);
    }
    default: {
      if (((!(!(instance && instance.$classData))) || (instance === null))) {
        return instance.p(x0);
      } else if ((instance instanceof $c_RTLong)) {
        return $f_jl_Long__equals__O__Z(instance, x0);
      } else if ((instance instanceof $Char)) {
        return $f_jl_Character__equals__O__Z($uC(instance), x0);
      } else {
        return $c_O.prototype.p.call(instance, x0);
      }
    }
  }
}
function $dp_hashCode__I(instance) {
  switch ((typeof instance)) {
    case "string": {
      return $f_T__hashCode__I(instance);
    }
    case "number": {
      return $f_jl_Double__hashCode__I(instance);
    }
    case "boolean": {
      return $f_jl_Boolean__hashCode__I(instance);
    }
    case "undefined": {
      return $f_jl_Void__hashCode__I(instance);
    }
    default: {
      if (((!(!(instance && instance.$classData))) || (instance === null))) {
        return instance.x();
      } else if ((instance instanceof $c_RTLong)) {
        return $f_jl_Long__hashCode__I(instance);
      } else if ((instance instanceof $Char)) {
        return $f_jl_Character__hashCode__I($uC(instance));
      } else {
        return $c_O.prototype.x.call(instance);
      }
    }
  }
}
function $dp_toString__T(instance) {
  return ((instance === (void 0)) ? "undefined" : instance.toString());
}
function $intDiv(arg0, arg1) {
  if ((arg1 === 0)) {
    throw new $c_jl_ArithmeticException("/ by zero");
  } else {
    return ((arg0 / arg1) | 0);
  }
}
function $intMod(arg0, arg1) {
  if ((arg1 === 0)) {
    throw new $c_jl_ArithmeticException("/ by zero");
  } else {
    return ((arg0 % arg1) | 0);
  }
}
function $doubleToInt(arg0) {
  return ((arg0 > 2147483647) ? 2147483647 : ((arg0 < (-2147483648)) ? (-2147483648) : (arg0 | 0)));
}
function $cToS(arg0) {
  return String.fromCharCode(arg0);
}
function $resolveSuperRef(arg0, arg1) {
  var getPrototypeOf = Object.getPrototyeOf;
  var getOwnPropertyDescriptor = Object.getOwnPropertyDescriptor;
  var superProto = arg0.prototype;
  while ((superProto !== null)) {
    var desc = getOwnPropertyDescriptor(superProto, arg1);
    if ((desc !== (void 0))) {
      return desc;
    }
    superProto = getPrototypeOf(superProto);
  }
}
function $superGet(arg0, arg1, arg2) {
  var desc = $resolveSuperRef(arg0, arg2);
  if ((desc !== (void 0))) {
    var getter = desc.get;
    return ((getter !== (void 0)) ? getter.call(arg1) : getter.value);
  }
}
function $superSet(arg0, arg1, arg2, arg3) {
  var desc = $resolveSuperRef(arg0, arg2);
  if ((desc !== (void 0))) {
    var setter = desc.set;
    if ((setter !== (void 0))) {
      setter.call(arg1, arg3);
      return (void 0);
    }
  }
  throw new TypeError((("super has no setter '" + arg2) + "'."));
}
function $arraycopyGeneric(arg0, arg1, arg2, arg3, arg4) {
  if ((((arg0 !== arg2) || (arg3 < arg1)) || (((arg1 + arg4) | 0) < arg3))) {
    for (var i = 0; (i < arg4); i = ((i + 1) | 0)) {
      arg2[((arg3 + i) | 0)] = arg0[((arg1 + i) | 0)];
    }
  } else {
    for (var i = ((arg4 - 1) | 0); (i >= 0); i = ((i - 1) | 0)) {
      arg2[((arg3 + i) | 0)] = arg0[((arg1 + i) | 0)];
    }
  }
}
var $lastIDHash = 0;
var $idHashCodeMap = new WeakMap();
function $systemIdentityHashCode(obj) {
  switch ((typeof obj)) {
    case "string": {
      return $f_T__hashCode__I(obj);
    }
    case "number": {
      return $f_jl_Double__hashCode__I(obj);
    }
    case "bigint": {
      var biHash = 0;
      if ((obj < BigInt(0))) {
        obj = (~obj);
      }
      while ((obj !== BigInt(0))) {
        biHash = (biHash ^ Number(BigInt.asIntN(32, obj)));
        obj = (obj >> BigInt(32));
      }
      return biHash;
    }
    case "boolean": {
      return (obj ? 1231 : 1237);
    }
    case "undefined": {
      return 0;
    }
    case "symbol": {
      var description = obj.description;
      return ((description === (void 0)) ? 0 : $f_T__hashCode__I(description));
    }
    default: {
      if ((obj === null)) {
        return 0;
      } else {
        var hash = $idHashCodeMap.get(obj);
        if ((hash === (void 0))) {
          hash = (($lastIDHash + 1) | 0);
          $lastIDHash = hash;
          $idHashCodeMap.set(obj, hash);
        }
        return hash;
      }
    }
  }
}
function $isByte(arg0) {
  return ((((typeof arg0) === "number") && (((arg0 << 24) >> 24) === arg0)) && ((1 / arg0) !== (1 / (-0))));
}
function $isShort(arg0) {
  return ((((typeof arg0) === "number") && (((arg0 << 16) >> 16) === arg0)) && ((1 / arg0) !== (1 / (-0))));
}
function $isInt(arg0) {
  return ((((typeof arg0) === "number") && ((arg0 | 0) === arg0)) && ((1 / arg0) !== (1 / (-0))));
}
function $isFloat(arg0) {
  return (((typeof arg0) === "number") && ((arg0 !== arg0) || (Math.fround(arg0) === arg0)));
}
function $bC(arg0) {
  return new $Char(arg0);
}
var $bC0 = $bC(0);
function $uC(arg0) {
  return ((arg0 === null) ? 0 : arg0.c);
}
function $uJ(arg0) {
  return ((arg0 === null) ? $L0 : arg0);
}
/** @constructor */
function $c_O() {
}
$p = $c_O.prototype;
$p.constructor = $c_O;
/** @constructor */
function $h_O() {
}
$h_O.prototype = $p;
$p.x = (function() {
  return $systemIdentityHashCode(this);
});
$p.p = (function(that) {
  return (this === that);
});
$p.A = (function() {
  var i = this.x();
  return (($objectClassName(this) + "@") + (+(i >>> 0.0)).toString(16));
});
$p.toString = (function() {
  return this.A();
});
function $ac_O(arg) {
  if (((typeof arg) === "number")) {
    this.a = new Array(arg);
    for (var i = 0; (i < arg); (i++)) {
      this.a[i] = null;
    }
  } else {
    this.a = arg;
  }
}
$p = $ac_O.prototype = new $h_O();
$p.constructor = $ac_O;
$p.j = (function(srcPos, dest, destPos, length) {
  $arraycopyGeneric(this.a, srcPos, dest.a, destPos, length);
});
$p.O = (function() {
  return new $ac_O(this.a.slice());
});
function $ah_O() {
}
$ah_O.prototype = $p;
function $ac_Z(arg) {
  if (((typeof arg) === "number")) {
    this.a = new Array(arg);
    for (var i = 0; (i < arg); (i++)) {
      this.a[i] = false;
    }
  } else {
    this.a = arg;
  }
}
$p = $ac_Z.prototype = new $h_O();
$p.constructor = $ac_Z;
$p.j = (function(srcPos, dest, destPos, length) {
  $arraycopyGeneric(this.a, srcPos, dest.a, destPos, length);
});
$p.O = (function() {
  return new $ac_Z(this.a.slice());
});
function $ac_C(arg) {
  if (((typeof arg) === "number")) {
    this.a = new Uint16Array(arg);
  } else {
    this.a = arg;
  }
}
$p = $ac_C.prototype = new $h_O();
$p.constructor = $ac_C;
$p.j = (function(srcPos, dest, destPos, length) {
  dest.a.set(this.a.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.O = (function() {
  return new $ac_C(this.a.slice());
});
function $ac_B(arg) {
  if (((typeof arg) === "number")) {
    this.a = new Int8Array(arg);
  } else {
    this.a = arg;
  }
}
$p = $ac_B.prototype = new $h_O();
$p.constructor = $ac_B;
$p.j = (function(srcPos, dest, destPos, length) {
  dest.a.set(this.a.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.O = (function() {
  return new $ac_B(this.a.slice());
});
function $ac_S(arg) {
  if (((typeof arg) === "number")) {
    this.a = new Int16Array(arg);
  } else {
    this.a = arg;
  }
}
$p = $ac_S.prototype = new $h_O();
$p.constructor = $ac_S;
$p.j = (function(srcPos, dest, destPos, length) {
  dest.a.set(this.a.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.O = (function() {
  return new $ac_S(this.a.slice());
});
function $ac_I(arg) {
  if (((typeof arg) === "number")) {
    this.a = new Int32Array(arg);
  } else {
    this.a = arg;
  }
}
$p = $ac_I.prototype = new $h_O();
$p.constructor = $ac_I;
$p.j = (function(srcPos, dest, destPos, length) {
  dest.a.set(this.a.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.O = (function() {
  return new $ac_I(this.a.slice());
});
function $ac_J(arg) {
  if (((typeof arg) === "number")) {
    this.a = new Array(arg);
    for (var i = 0; (i < arg); (i++)) {
      this.a[i] = $L0;
    }
  } else {
    this.a = arg;
  }
}
$p = $ac_J.prototype = new $h_O();
$p.constructor = $ac_J;
$p.j = (function(srcPos, dest, destPos, length) {
  $arraycopyGeneric(this.a, srcPos, dest.a, destPos, length);
});
$p.O = (function() {
  return new $ac_J(this.a.slice());
});
function $ac_F(arg) {
  if (((typeof arg) === "number")) {
    this.a = new Float32Array(arg);
  } else {
    this.a = arg;
  }
}
$p = $ac_F.prototype = new $h_O();
$p.constructor = $ac_F;
$p.j = (function(srcPos, dest, destPos, length) {
  dest.a.set(this.a.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.O = (function() {
  return new $ac_F(this.a.slice());
});
function $ac_D(arg) {
  if (((typeof arg) === "number")) {
    this.a = new Float64Array(arg);
  } else {
    this.a = arg;
  }
}
$p = $ac_D.prototype = new $h_O();
$p.constructor = $ac_D;
$p.j = (function(srcPos, dest, destPos, length) {
  dest.a.set(this.a.subarray(srcPos, ((srcPos + length) | 0)), destPos);
});
$p.O = (function() {
  return new $ac_D(this.a.slice());
});
function $TypeData() {
  this.C = (void 0);
  this.n = null;
  this.O = null;
  this.B = null;
  this.D = 0;
  this.z = null;
  this.E = "";
  this.L = (void 0);
  this.A = (void 0);
  this.F = (void 0);
  this.w = (void 0);
  this.J = false;
  this.N = "";
  this.X = false;
  this.Y = false;
  this.Z = false;
  this.I = (void 0);
}
$p = $TypeData.prototype;
$p.p = (function(zero, arrayEncodedName, displayName, arrayClass, typedArrayClass) {
  this.n = ({});
  this.z = zero;
  this.E = arrayEncodedName;
  var self = this;
  this.F = ((that) => (that === self));
  this.N = displayName;
  this.X = true;
  this.I = ((obj) => false);
  if ((arrayClass !== (void 0))) {
    this.A = new $TypeData().y(this, arrayClass, typedArrayClass);
  }
  return this;
});
$p.i = (function(kindOrCtor, fullName, ancestors, isInstance) {
  var internalName = Object.getOwnPropertyNames(ancestors)[0];
  this.n = ancestors;
  this.E = (("L" + fullName) + ";");
  this.F = ((that) => (!(!that.n[internalName])));
  this.J = (kindOrCtor === 2);
  this.N = fullName;
  this.Y = (kindOrCtor === 1);
  this.I = (isInstance || ((obj) => (!(!((obj && obj.$classData) && obj.$classData.n[internalName])))));
  if (((typeof kindOrCtor) !== "number")) {
    kindOrCtor.prototype.$classData = this;
  }
  return this;
});
$p.y = (function(componentData, arrayClass, typedArrayClass, isAssignableFromFun) {
  arrayClass.prototype.$classData = this;
  var name = ("[" + componentData.E);
  this.C = arrayClass;
  this.n = ({
    N: 1,
    a: 1
  });
  this.O = componentData;
  this.B = componentData;
  this.D = 1;
  this.E = name;
  this.N = name;
  this.Z = true;
  var self = this;
  this.F = (isAssignableFromFun || ((that) => (self === that)));
  this.w = (typedArrayClass ? ((array) => new arrayClass(new typedArrayClass(array))) : ((array) => new arrayClass(array)));
  this.I = ((obj) => (obj instanceof arrayClass));
  return this;
});
$p.a = (function(componentData) {
  function ArrayClass(arg) {
    if (((typeof arg) === "number")) {
      this.a = new Array(arg);
      for (var i = 0; (i < arg); (i++)) {
        this.a[i] = null;
      }
    } else {
      this.a = arg;
    }
  }
  var $p = ArrayClass.prototype = new $ah_O();
  $p.constructor = ArrayClass;
  $p.j = (function(srcPos, dest, destPos, length) {
    $arraycopyGeneric(this.a, srcPos, dest.a, destPos, length);
  });
  $p.O = (function() {
    return new ArrayClass(this.a.slice());
  });
  $p.$classData = this;
  var arrayBase = (componentData.B || componentData);
  var arrayDepth = (componentData.D + 1);
  var name = ("[" + componentData.E);
  this.C = ArrayClass;
  this.n = ({
    N: 1,
    a: 1
  });
  this.O = componentData;
  this.B = arrayBase;
  this.D = arrayDepth;
  this.E = name;
  this.N = name;
  this.Z = true;
  var isAssignableFromFun = ((that) => {
    var thatDepth = that.D;
    return ((thatDepth === arrayDepth) ? arrayBase.F(that.B) : ((thatDepth > arrayDepth) && (arrayBase === $d_O)));
  });
  this.F = isAssignableFromFun;
  this.w = ((array) => new ArrayClass(array));
  var self = this;
  this.I = ((obj) => {
    var data = (obj && obj.$classData);
    return ((!(!data)) && ((data === self) || isAssignableFromFun(data)));
  });
  return this;
});
$p.r = (function() {
  if ((!this.A)) {
    this.A = new $TypeData().a(this);
  }
  return this.A;
});
$p.l = (function() {
  if ((!this.L)) {
    this.L = new $c_jl_Class(this);
  }
  return this.L;
});
$p.R = (function(that) {
  return ((this === that) || this.F(that));
});
$p.S = (function() {
  return (this.P ? this.P.l() : null);
});
$p.Q = (function() {
  return (this.O ? this.O.l() : null);
});
$p.U = (function(length) {
  if ((this === $d_V)) {
    throw $ct_jl_IllegalArgumentException__(new $c_jl_IllegalArgumentException());
  }
  return new (this.r().C)(length);
});
function $isArrayOf_O(obj, depth) {
  var data = (obj && obj.$classData);
  if ((!data)) {
    return false;
  } else {
    var arrayDepth = data.D;
    return ((arrayDepth === depth) ? (!data.B.X) : (arrayDepth > depth));
  }
}
function $isArrayOf_Z(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && (obj.$classData.B === $d_Z))));
}
function $isArrayOf_C(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && (obj.$classData.B === $d_C))));
}
function $isArrayOf_B(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && (obj.$classData.B === $d_B))));
}
function $isArrayOf_S(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && (obj.$classData.B === $d_S))));
}
function $isArrayOf_I(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && (obj.$classData.B === $d_I))));
}
function $isArrayOf_J(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && (obj.$classData.B === $d_J))));
}
function $isArrayOf_F(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && (obj.$classData.B === $d_F))));
}
function $isArrayOf_D(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && (obj.$classData.B === $d_D))));
}
var $d_O = new $TypeData();
$d_O.n = ({});
$d_O.E = "Ljava.lang.Object;";
$d_O.F = ((that) => (!that.X));
$d_O.N = "java.lang.Object";
$d_O.I = ((obj) => (obj !== null));
$d_O.A = new $TypeData().y($d_O, $ac_O, (void 0), ((that) => {
  var thatDepth = that.D;
  return ((thatDepth === 1) ? (!that.B.X) : (thatDepth > 1));
}));
$c_O.prototype.$classData = $d_O;
var $d_V = new $TypeData().p((void 0), "V", "void", (void 0), (void 0));
var $d_Z = new $TypeData().p(false, "Z", "boolean", $ac_Z, (void 0));
var $d_C = new $TypeData().p(0, "C", "char", $ac_C, Uint16Array);
var $d_B = new $TypeData().p(0, "B", "byte", $ac_B, Int8Array);
var $d_S = new $TypeData().p(0, "S", "short", $ac_S, Int16Array);
var $d_I = new $TypeData().p(0, "I", "int", $ac_I, Int32Array);
var $d_J = new $TypeData().p(null, "J", "long", $ac_J, (void 0));
var $d_F = new $TypeData().p(0.0, "F", "float", $ac_F, Float32Array);
var $d_D = new $TypeData().p(0.0, "D", "double", $ac_D, Float64Array);
function $p_Lgrade_BrowserQuantizer$__scores__Lgrade_Scores($thiz) {
  var this$1 = $thiz.en;
  if (this$1.P()) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), "Load scores first.");
  }
  return this$1.ds();
}
/** @constructor */
function $c_Lgrade_BrowserQuantizer$() {
  this.en = null;
  this.dx = null;
  $n_Lgrade_BrowserQuantizer$ = this;
  this.en = $m_s_None$();
  this.dx = $m_s_None$();
}
$p = $c_Lgrade_BrowserQuantizer$.prototype = new $h_O();
$p.constructor = $c_Lgrade_BrowserQuantizer$;
/** @constructor */
function $h_Lgrade_BrowserQuantizer$() {
}
$h_Lgrade_BrowserQuantizer$.prototype = $p;
$p.ik = (function(input) {
  var this$4 = new $c_sjs_js_ArrayOps$ArrayIterator(input);
  var capacity = 0;
  var size = 0;
  var jsElems = null;
  capacity = 0;
  size = 0;
  jsElems = [];
  while (this$4.g()) {
    var elem = this$4.e();
    var unboxedElem = ((elem === null) ? 0.0 : elem);
    jsElems.push(unboxedElem);
  }
  var loaded = new $c_Lgrade_Scores(new $ac_D(new Float64Array(jsElems)));
  this.en = new $c_s_Some(loaded);
  this.dx = $m_s_None$();
  return $m_sjs_js_special_package$().ee($m_sr_ScalaRunTime$().em(new ($d_T2.r().C)([new $c_T2("values", [...$m_sjsr_Compat$().ej($m_sr_ScalaRunTime$().j6(loaded.bM))]), new $c_T2("counts", [...$m_sjsr_Compat$().ej($m_sr_ScalaRunTime$().fj(loaded.aW))]), new $c_T2("n", loaded.aN), new $c_T2("d", loaded.V)])));
});
$p.iN = (function(lo, hi) {
  var k = (lo.length | 0);
  if ((k >= 1)) {
    var y = $p_Lgrade_BrowserQuantizer$__scores__Lgrade_Scores(this).V;
    var $x_1 = (k <= ((y > 15) ? 15 : y));
  } else {
    var $x_1 = false;
  }
  if ((!$x_1)) {
    var y$1 = $p_Lgrade_BrowserQuantizer$__scores__Lgrade_Scores($m_Lgrade_BrowserQuantizer$()).V;
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), (("requirement failed: " + ("Use 1 to " + ((y$1 > 15) ? 15 : y$1))) + " grades."));
  }
  matchResult1: {
    var baseline;
    var x1 = this.dx;
    if ((x1 instanceof $c_s_Some)) {
      var x3 = x1.bP;
      if (((x3 !== null) && (k === (x3.Y | 0)))) {
        var baseline = x3.a0;
        break matchResult1;
      }
    }
    var reference$2 = $p_Lgrade_BrowserQuantizer$__scores__Lgrade_Scores(this).hn(k);
    this.dx = new $c_s_Some(new $c_T2(k, reference$2));
    var baseline = reference$2;
  }
  var $x_3 = $p_Lgrade_BrowserQuantizer$__scores__Lgrade_Scores(this);
  var this$11 = new $c_sjs_js_ArrayOps$ArrayIterator(lo);
  var capacity = 0;
  var size = 0;
  var jsElems = null;
  capacity = 0;
  size = 0;
  jsElems = [];
  while (this$11.g()) {
    var elem = this$11.e();
    var unboxedElem = ((elem === null) ? 0 : elem);
    jsElems.push(unboxedElem);
  }
  var $x_2 = new $ac_I(new Int32Array(jsElems));
  var this$17 = new $c_sjs_js_ArrayOps$ArrayIterator(hi);
  var capacity$1 = 0;
  var size$1 = 0;
  var jsElems$1 = null;
  capacity$1 = 0;
  size$1 = 0;
  jsElems$1 = [];
  while (this$17.g()) {
    var elem$1 = this$17.e();
    var unboxedElem$1 = ((elem$1 === null) ? 0 : elem$1);
    jsElems$1.push(unboxedElem$1);
  }
  var solution = $x_3.iO($x_2, new $ac_I(new Int32Array(jsElems$1)), baseline);
  return $m_sjs_js_special_package$().ee($m_sr_ScalaRunTime$().em(new ($d_T2.r().C)([new $c_T2("fit", this.fc([...$m_sjsr_Compat$().ej($m_sr_ScalaRunTime$().fj(solution.ci.aV))])), new $c_T2("reference", this.fc([...$m_sjsr_Compat$().ej($m_sr_ScalaRunTime$().fj(solution.cA.aV))])), new $c_T2("status", solution.cC), new $c_T2("violation", solution.ci.ce), new $c_T2("referenceSource", solution.cB)])));
});
$p.fc = (function(cuts) {
  var this$4 = new $c_sjs_js_ArrayOps$ArrayIterator(cuts);
  var capacity = 0;
  var size = 0;
  var jsElems = null;
  capacity = 0;
  size = 0;
  jsElems = [];
  while (this$4.g()) {
    var elem = this$4.e();
    var unboxedElem = ((elem === null) ? 0 : elem);
    jsElems.push(unboxedElem);
  }
  var ends = new $ac_I(new Int32Array(jsElems));
  if (((((ends.a.length >= 2) && (ends.a.length <= 16)) && (($m_sc_ArrayOps$().fa(ends) | 0) === 0)) && (($m_sc_ArrayOps$().ec(ends) | 0) === $p_Lgrade_BrowserQuantizer$__scores__Lgrade_Scores(this).V))) {
    var this$10 = $m_sc_ArrayOps$().fb(ends).hN(1);
    var res = true;
    var it = this$10.m();
    while ((res && it.g())) {
      var x0 = it.e();
      var j = (x0 | 0);
      res = (ends.a[j] > ends.a[(((-1) + j) | 0)]);
    }
    var $x_1 = res;
  } else {
    var $x_1 = false;
  }
  if ((!$x_1)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), "requirement failed: Invalid grade boundaries.");
  }
  var bins = [];
  var normalizedSSE = 0.0;
  var numericZero = false;
  var j$2 = 0;
  while ((j$2 < (((-1) + ends.a.length) | 0))) {
    var l = ends.a[j$2];
    var r = ends.a[((1 + j$2) | 0)];
    var stats = $p_Lgrade_BrowserQuantizer$__scores__Lgrade_Scores(this).dC.fi(l, r);
    var min = $p_Lgrade_BrowserQuantizer$__scores__Lgrade_Scores(this).bM.a[l];
    var max = $p_Lgrade_BrowserQuantizer$__scores__Lgrade_Scores(this).bM.a[(((-1) + r) | 0)];
    if (((min !== max) && (stats.aM === 0.0))) {
      numericZero = true;
    }
    var y = (stats.b9 * $p_Lgrade_BrowserQuantizer$__scores__Lgrade_Scores(this).ch);
    var y$1 = (+Math.max(min, y));
    var mean = (+Math.min(max, y$1));
    normalizedSSE = (normalizedSSE + stats.aM);
    bins.push($m_sjs_js_special_package$().ee($m_sr_ScalaRunTime$().em(new ($d_T2.r().C)([new $c_T2("count", stats.aD), new $c_T2("mean", mean), new $c_T2("min", min), new $c_T2("max", max)]))));
    j$2 = ((1 + j$2) | 0);
  }
  return $m_sjs_js_special_package$().ee($m_sr_ScalaRunTime$().em(new ($d_T2.r().C)([new $c_T2("cuts", cuts), new $c_T2("bins", bins), new $c_T2("sse", ((normalizedSSE * $p_Lgrade_BrowserQuantizer$__scores__Lgrade_Scores(this).ch) * $p_Lgrade_BrowserQuantizer$__scores__Lgrade_Scores(this).ch)), new $c_T2("normalizedSSE", normalizedSSE), new $c_T2("numericZero", numericZero), new $c_T2("structuralZero", ((((-1) + ends.a.length) | 0) === $p_Lgrade_BrowserQuantizer$__scores__Lgrade_Scores(this).V))])));
});
$p.solve = (function(arg, arg$2) {
  return this.iN(arg, arg$2);
});
$p.inspect = (function(arg) {
  return this.fc(arg);
});
$p.load = (function(arg) {
  return this.ik(arg);
});
var $d_Lgrade_BrowserQuantizer$ = new $TypeData().i($c_Lgrade_BrowserQuantizer$, "grade.BrowserQuantizer$", ({
  be: 1
}));
var $n_Lgrade_BrowserQuantizer$;
function $m_Lgrade_BrowserQuantizer$() {
  if ((!$n_Lgrade_BrowserQuantizer$)) {
    $n_Lgrade_BrowserQuantizer$ = new $c_Lgrade_BrowserQuantizer$();
  }
  return $n_Lgrade_BrowserQuantizer$;
}
function $p_Lgrade_Moments__add__AD__AD__I__D__V($thiz, hi, lo, i, x) {
  var s = (hi.a[i] + x);
  var b = (s - hi.a[i]);
  hi.a[((1 + i) | 0)] = s;
  lo.a[((1 + i) | 0)] = (lo.a[i] + ((hi.a[i] - (s - b)) + (x - b)));
}
/** @constructor */
function $c_Lgrade_Moments(values, counts) {
  this.eo = null;
  this.dy = null;
  this.cf = 0;
  this.bK = null;
  this.dB = null;
  this.dA = null;
  this.cg = null;
  this.dz = null;
  this.eo = counts;
  var d = values.a.length;
  this.dy = new $c_Lgrade_Moment(0, 0.0, 0.0);
  var i = (((-1) + (d << 1)) | 0);
  this.cf = (((-2147483648) >> (Math.clz32(i) | 0)) & i);
  var n = (this.cf << 1);
  if ((n <= 0)) {
    var $x_1 = new ($d_Lgrade_Moment.r().C)(0);
  } else {
    var array = new ($d_Lgrade_Moment.r().C)(n);
    var i$1 = 0;
    while ((i$1 < n)) {
      array.a[i$1] = this.dy;
      i$1 = ((1 + i$1) | 0);
    }
    var $x_1 = array;
  }
  this.bK = $x_1;
  var origin = (((+$m_sc_ArrayOps$().fa(values)) / 2.0) + ((+$m_sc_ArrayOps$().ec(values)) / 2.0));
  this.dB = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([((1 + d) | 0)])));
  this.dA = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([((1 + d) | 0)])));
  this.cg = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([((1 + d) | 0)])));
  this.dz = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([((1 + d) | 0)])));
  var i$2 = 0;
  while ((i$2 < d)) {
    var w = ((counts.a[((1 + i$2) | 0)] - counts.a[i$2]) | 0);
    var x = (values.a[i$2] - origin);
    $p_Lgrade_Moments__add__AD__AD__I__D__V(this, this.dB, this.dA, i$2, (w * x));
    $p_Lgrade_Moments__add__AD__AD__I__D__V(this, this.cg, this.dz, i$2, ((w * x) * x));
    this.bK.a[((this.cf + i$2) | 0)] = new $c_Lgrade_Moment(w, values.a[i$2], 0.0);
    i$2 = ((1 + i$2) | 0);
  }
  i$2 = (((-1) + this.cf) | 0);
  while ((i$2 > 0)) {
    this.bK.a[i$2] = this.bK.a[(i$2 << 1)].e6(this.bK.a[((1 + (i$2 << 1)) | 0)]);
    i$2 = (((-1) + i$2) | 0);
  }
}
$p = $c_Lgrade_Moments.prototype = new $h_O();
$p.constructor = $c_Lgrade_Moments;
/** @constructor */
function $h_Lgrade_Moments() {
}
$h_Lgrade_Moments.prototype = $p;
$p.fi = (function(start, end) {
  var l = ((this.cf + start) | 0);
  var r = ((this.cf + end) | 0);
  var left = this.dy;
  var right = this.dy;
  while ((l < r)) {
    if (((1 & l) === 1)) {
      left = left.e6(this.bK.a[l]);
      l = ((1 + l) | 0);
    }
    if (((1 & r) === 1)) {
      r = (((-1) + r) | 0);
      right = this.bK.a[r].e6(right);
    }
    l = ((l >>> 1) | 0);
    r = ((r >>> 1) | 0);
  }
  return left.e6(right);
});
$p.hG = (function(start, end) {
  if ((((end - start) | 0) === 1)) {
    return 0.0;
  } else {
    var w = ((this.eo.a[end] - this.eo.a[start]) | 0);
    var s = ((this.dB.a[end] - this.dB.a[start]) + (this.dA.a[end] - this.dA.a[start]));
    var q = ((this.cg.a[end] - this.cg.a[start]) + (this.dz.a[end] - this.dz.a[start]));
    var meanSquare = (s * (s / w));
    var sse = (q - meanSquare);
    var x = this.cg.a[end];
    var y = this.cg.a[start];
    if ((sse > (1.0E-8 * ((+Math.max(x, y)) + meanSquare)))) {
      return sse;
    } else {
      return this.fi(start, end).aM;
    }
  }
});
var $d_Lgrade_Moments = new $TypeData().i($c_Lgrade_Moments, "grade.Moments", ({
  bf: 1
}));
function $p_Lgrade_Scores__costOf__Lgrade_Fit__D($thiz, fit) {
  var sum = 0.0;
  var j = 1;
  while ((j < fit.aV.a.length)) {
    sum = (sum + $thiz.dC.fi(fit.aV.a[(((-1) + j) | 0)], fit.aV.a[j]).aM);
    j = ((1 + j) | 0);
  }
  return sum;
}
function $p_Lgrade_Scores__optimize__AI__AI__Z__s_Option($thiz, lo, hi, relaxed) {
  var k = lo.a.length;
  var n2 = ((1 + $thiz.V) | 0);
  if ((k <= 0)) {
    var back = new ($d_I.r().r().C)(0);
  } else {
    var array = new ($d_I.r().r().C)(k);
    var i = 0;
    while ((i < k)) {
      var $x_2 = i;
      if ((n2 <= 0)) {
        var $x_1 = new $ac_I(0);
      } else {
        var array$1 = new $ac_I(n2);
        var i$1 = 0;
        while ((i$1 < n2)) {
          array$1.a[i$1] = (-1);
          i$1 = ((1 + i$1) | 0);
        }
        var $x_1 = array$1;
      }
      array.a[$x_2] = $x_1;
      i = ((1 + i) | 0);
    }
    var back = array;
  }
  var n = ((1 + $thiz.V) | 0);
  if ((n <= 0)) {
    var $x_3 = new $ac_I(0);
  } else {
    var array$2 = new $ac_I(n);
    var i$2 = 0;
    while ((i$2 < n)) {
      array$2.a[i$2] = 2147483647;
      i$2 = ((1 + i$2) | 0);
    }
    var $x_3 = array$2;
  }
  var prevV = new $c_sr_ObjectRef($x_3);
  var nextV = new $c_sr_ObjectRef($m_jl_reflect_Array$().f($d_I.l(), new $ac_I(new Int32Array([((1 + $thiz.V) | 0)]))));
  var prevS = new $c_sr_ObjectRef($m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([((1 + $thiz.V) | 0)]))));
  var nextS = new $c_sr_ObjectRef($m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([((1 + $thiz.V) | 0)]))));
  prevV.R.a[0] = 0;
  var candidates = $m_jl_reflect_Array$().f($d_I.l(), new $ac_I(new Int32Array([((1 + $thiz.V) | 0)])));
  var rows = $m_jl_reflect_Array$().f($d_I.l(), new $ac_I(new Int32Array([((1 + $thiz.V) | 0)])));
  var left = $m_jl_reflect_Array$().f($d_I.l(), new $ac_I(new Int32Array([((1 + $thiz.V) | 0)])));
  var right = $m_jl_reflect_Array$().f($d_I.l(), new $ac_I(new Int32Array([((1 + $thiz.V) | 0)])));
  var grade = new $c_sr_IntRef(0);
  while ((grade.aC < k)) {
    $m_ju_Arrays$().i0(nextV.R, 2147483647);
    var candidateCount = 0;
    var h = 0;
    while ((h < $thiz.V)) {
      if ((prevV.R.a[h] !== 2147483647)) {
        candidates.a[candidateCount] = h;
        candidateCount = ((1 + candidateCount) | 0);
      }
      h = ((1 + h) | 0);
    }
    var lower = 0;
    var upper = 0;
    var rowCount = 0;
    var end = ((grade.aC === (((-1) + k) | 0)) ? $thiz.V : ((1 + grade.aC) | 0));
    var last = (($thiz.V - (((-1) + ((k - grade.aC) | 0)) | 0)) | 0);
    while ((end <= last)) {
      var minPrefix = (relaxed ? 0 : (($thiz.aW.a[end] - hi.a[grade.aC]) | 0));
      var maxPrefix = (($thiz.aW.a[end] - (relaxed ? 1 : lo.a[grade.aC])) | 0);
      while (((lower < candidateCount) && ($thiz.aW.a[candidates.a[lower]] < minPrefix))) {
        lower = ((1 + lower) | 0);
      }
      while (((upper < candidateCount) && ($thiz.aW.a[candidates.a[upper]] <= maxPrefix))) {
        upper = ((1 + upper) | 0);
      }
      if ((lower < upper)) {
        rows.a[rowCount] = end;
        left.a[rowCount] = lower;
        right.a[rowCount] = (((-1) + upper) | 0);
        rowCount = ((1 + rowCount) | 0);
      }
      end = ((1 + end) | 0);
    }
    if ((rowCount === 0)) {
      return $m_s_None$();
    }
    $p_Lgrade_Scores__fill$1__AI__AI__AI__I__AI__sr_ObjectRef__Z__AI__sr_IntRef__AI__sr_ObjectRef__sr_ObjectRef__sr_ObjectRef__AAI__I__I__I__I__V($thiz, rows, left, right, 2147483647, candidates, prevV, relaxed, lo, grade, hi, prevS, nextV, nextS, back, 0, (((-1) + rowCount) | 0), 0, (((-1) + candidateCount) | 0));
    var v = prevV.R;
    prevV.R = nextV.R;
    nextV.R = v;
    var s = prevS.R;
    prevS.R = nextS.R;
    nextS.R = s;
    grade.aC = ((1 + grade.aC) | 0);
  }
  if ((prevV.R.a[$thiz.V] === 2147483647)) {
    return $m_s_None$();
  } else {
    var cuts = $m_jl_reflect_Array$().f($d_I.l(), new $ac_I(new Int32Array([((1 + k) | 0)])));
    cuts.a[k] = $thiz.V;
    var j = k;
    while ((j > 0)) {
      cuts.a[(((-1) + j) | 0)] = back.a[(((-1) + j) | 0)].a[cuts.a[j]];
      j = (((-1) + j) | 0);
    }
    return new $c_s_Some(new $c_Lgrade_Fit(cuts, prevV.R.a[$thiz.V]));
  }
}
function $p_Lgrade_Scores__fill$1__AI__AI__AI__I__AI__sr_ObjectRef__Z__AI__sr_IntRef__AI__sr_ObjectRef__sr_ObjectRef__sr_ObjectRef__AAI__I__I__I__I__V($thiz, rows$1, left$1, right$1, invalid$2, candidates$1, prevV$1, relaxed$1, lo$3, grade$1, hi$3, prevS$1, nextV$1, nextS$1, back$1, first, lastRow, firstCandidate, lastCandidate) {
  var firstCandidate$tailLocal1 = firstCandidate;
  var first$tailLocal1 = first;
  while (true) {
    if ((first$tailLocal1 <= lastRow)) {
      var row = ((((first$tailLocal1 + lastRow) | 0) >>> 1) | 0);
      var end = rows$1.a[row];
      var x = left$1.a[row];
      var y = firstCandidate$tailLocal1;
      var lower = ((x > y) ? x : y);
      var x$1 = right$1.a[row];
      var pos = ((x$1 < lastCandidate) ? x$1 : lastCandidate);
      var best = pos;
      var bestV = invalid$2;
      var bestS = Infinity;
      while ((pos >= lower)) {
        var start = candidates$1.a[pos];
        var size = (($thiz.aW.a[end] - $thiz.aW.a[start]) | 0);
        var v = ((prevV$1.R.a[start] + (relaxed$1 ? $thiz.j4(size, lo$3.a[grade$1.aC], hi$3.a[grade$1.aC]) : 0)) | 0);
        if ((v <= bestV)) {
          var s = (prevS$1.R.a[start] + $thiz.dC.hG(start, end));
          if (((v < bestV) || (s < bestS))) {
            best = pos;
            bestV = v;
            bestS = s;
          }
        }
        pos = (((-1) + pos) | 0);
      }
      nextV$1.R.a[end] = bestV;
      nextS$1.R.a[end] = bestS;
      back$1.a[grade$1.aC].a[end] = candidates$1.a[best];
      $p_Lgrade_Scores__fill$1__AI__AI__AI__I__AI__sr_ObjectRef__Z__AI__sr_IntRef__AI__sr_ObjectRef__sr_ObjectRef__sr_ObjectRef__AAI__I__I__I__I__V($thiz, rows$1, left$1, right$1, invalid$2, candidates$1, prevV$1, relaxed$1, lo$3, grade$1, hi$3, prevS$1, nextV$1, nextS$1, back$1, first$tailLocal1, (((-1) + row) | 0), firstCandidate$tailLocal1, best);
      var first$tailLocal1$tmp1 = ((1 + row) | 0);
      var firstCandidate$tailLocal1$tmp1 = best;
      first$tailLocal1 = first$tailLocal1$tmp1;
      firstCandidate$tailLocal1 = firstCandidate$tailLocal1$tmp1;
    } else {
      return (void 0);
    }
  }
}
/** @constructor */
function $c_Lgrade_Scores(input) {
  this.bL = null;
  this.aN = 0;
  this.bM = null;
  this.aW = null;
  this.V = 0;
  this.ch = 0.0;
  this.fl = null;
  this.dC = null;
  if ((!((input.a.length !== 0) && (input.a.length <= 50000)))) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), "requirement failed: Use 1 to 50,000 numeric scores.");
  }
  _return: {
    var i = 0;
    while ((i < input.a.length)) {
      var x1 = i;
      var x0 = input.a[x1];
      if ((!((x0 === x0) && (!((x0 === Infinity) || (x0 === (-Infinity))))))) {
        var $x_1 = false;
        break _return;
      }
      i = ((1 + i) | 0);
    }
    var $x_1 = true;
  }
  if ((!$x_1)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), "requirement failed: Each score must be a finite number.");
  }
  var f = ((x) => {
    var x$1 = (+x);
    return ((x$1 === 0.0) ? 0.0 : x$1);
  });
  var len = input.a.length;
  var ys = new $ac_D(len);
  if ((len > 0)) {
    var i$1 = 0;
    if ((input instanceof $ac_O)) {
      while ((i$1 < len)) {
        var $x_2 = i$1;
        var x0$1 = input.a[i$1];
        ys.a[$x_2] = (+f(x0$1));
        i$1 = ((1 + i$1) | 0);
      }
    } else if ((input instanceof $ac_I)) {
      while ((i$1 < len)) {
        var $x_3 = i$1;
        var x0$2 = input.a[i$1];
        ys.a[$x_3] = (+f(x0$2));
        i$1 = ((1 + i$1) | 0);
      }
    } else if ((input !== null)) {
      while ((i$1 < len)) {
        var $x_4 = i$1;
        var x0$3 = input.a[i$1];
        ys.a[$x_4] = (+f(x0$3));
        i$1 = ((1 + i$1) | 0);
      }
    } else if ((input instanceof $ac_J)) {
      while ((i$1 < len)) {
        var $x_5 = i$1;
        var t = input.a[i$1];
        var lo = t.c;
        var hi = t.d;
        ys.a[$x_5] = (+f(new $c_RTLong(lo, hi)));
        i$1 = ((1 + i$1) | 0);
      }
    } else if ((input instanceof $ac_F)) {
      while ((i$1 < len)) {
        var $x_6 = i$1;
        var x0$4 = input.a[i$1];
        ys.a[$x_6] = (+f(x0$4));
        i$1 = ((1 + i$1) | 0);
      }
    } else if ((input instanceof $ac_C)) {
      while ((i$1 < len)) {
        var $x_7 = i$1;
        var x0$5 = input.a[i$1];
        ys.a[$x_7] = (+f($bC(x0$5)));
        i$1 = ((1 + i$1) | 0);
      }
    } else if ((input instanceof $ac_B)) {
      while ((i$1 < len)) {
        var $x_8 = i$1;
        var x0$6 = input.a[i$1];
        ys.a[$x_8] = (+f(x0$6));
        i$1 = ((1 + i$1) | 0);
      }
    } else if ((input instanceof $ac_S)) {
      while ((i$1 < len)) {
        var $x_9 = i$1;
        var x0$7 = input.a[i$1];
        ys.a[$x_9] = (+f(x0$7));
        i$1 = ((1 + i$1) | 0);
      }
    } else if ((input instanceof $ac_Z)) {
      while ((i$1 < len)) {
        var $x_10 = i$1;
        var x0$8 = input.a[i$1];
        ys.a[$x_10] = (+f(x0$8));
        i$1 = ((1 + i$1) | 0);
      }
    } else {
      throw new $c_s_MatchError(input);
    }
  }
  this.bL = ys;
  $m_ju_Arrays$().fg(this.bL);
  this.aN = this.bL.a.length;
  var distinct = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([this.aN])));
  var starts = $m_jl_reflect_Array$().f($d_I.l(), new $ac_I(new Int32Array([((1 + this.aN) | 0)])));
  var unique = 0;
  var i$2 = 0;
  while ((i$2 < this.aN)) {
    if (((i$2 === 0) || (this.bL.a[i$2] !== this.bL.a[(((-1) + i$2) | 0)]))) {
      distinct.a[unique] = this.bL.a[i$2];
      starts.a[unique] = i$2;
      unique = ((1 + unique) | 0);
    }
    i$2 = ((1 + i$2) | 0);
  }
  starts.a[unique] = this.aN;
  this.bM = $m_ju_Arrays$().e7(distinct, unique);
  this.aW = $m_ju_Arrays$().dn(starts, ((1 + unique) | 0));
  this.V = unique;
  var x$2 = (+$m_sc_ArrayOps$().fa(this.bM));
  var x$4 = (+Math.abs(x$2));
  var x$3 = (+$m_sc_ArrayOps$().ec(this.bM));
  var y = (+Math.abs(x$3));
  var maxAbs = (+Math.max(x$4, y));
  this.ch = (((maxAbs > 1.0E110) || ((maxAbs > 0.0) && (maxAbs < 1.0E-110))) ? maxAbs : 1.0);
  var xs$2 = this.bM;
  var f$1 = ((_$2) => ((+_$2) / this.ch));
  var len$1 = xs$2.a.length;
  var ys$1 = new $ac_D(len$1);
  if ((len$1 > 0)) {
    var i$3 = 0;
    if ((xs$2 instanceof $ac_O)) {
      while ((i$3 < len$1)) {
        var $x_11 = i$3;
        var x0$9 = xs$2.a[i$3];
        ys$1.a[$x_11] = (+f$1(x0$9));
        i$3 = ((1 + i$3) | 0);
      }
    } else if ((xs$2 instanceof $ac_I)) {
      while ((i$3 < len$1)) {
        var $x_12 = i$3;
        var x0$10 = xs$2.a[i$3];
        ys$1.a[$x_12] = (+f$1(x0$10));
        i$3 = ((1 + i$3) | 0);
      }
    } else if ((xs$2 !== null)) {
      while ((i$3 < len$1)) {
        var $x_13 = i$3;
        var x0$11 = xs$2.a[i$3];
        ys$1.a[$x_13] = (+f$1(x0$11));
        i$3 = ((1 + i$3) | 0);
      }
    } else if ((xs$2 instanceof $ac_J)) {
      while ((i$3 < len$1)) {
        var $x_14 = i$3;
        var t$1 = xs$2.a[i$3];
        var lo$1 = t$1.c;
        var hi$1 = t$1.d;
        ys$1.a[$x_14] = (+f$1(new $c_RTLong(lo$1, hi$1)));
        i$3 = ((1 + i$3) | 0);
      }
    } else if ((xs$2 instanceof $ac_F)) {
      while ((i$3 < len$1)) {
        var $x_15 = i$3;
        var x0$12 = xs$2.a[i$3];
        ys$1.a[$x_15] = (+f$1(x0$12));
        i$3 = ((1 + i$3) | 0);
      }
    } else if ((xs$2 instanceof $ac_C)) {
      while ((i$3 < len$1)) {
        var $x_16 = i$3;
        var x0$13 = xs$2.a[i$3];
        ys$1.a[$x_16] = (+f$1($bC(x0$13)));
        i$3 = ((1 + i$3) | 0);
      }
    } else if ((xs$2 instanceof $ac_B)) {
      while ((i$3 < len$1)) {
        var $x_17 = i$3;
        var x0$14 = xs$2.a[i$3];
        ys$1.a[$x_17] = (+f$1(x0$14));
        i$3 = ((1 + i$3) | 0);
      }
    } else if ((xs$2 instanceof $ac_S)) {
      while ((i$3 < len$1)) {
        var $x_18 = i$3;
        var x0$15 = xs$2.a[i$3];
        ys$1.a[$x_18] = (+f$1(x0$15));
        i$3 = ((1 + i$3) | 0);
      }
    } else if ((xs$2 instanceof $ac_Z)) {
      while ((i$3 < len$1)) {
        var $x_19 = i$3;
        var x0$16 = xs$2.a[i$3];
        ys$1.a[$x_19] = (+f$1(x0$16));
        i$3 = ((1 + i$3) | 0);
      }
    } else {
      throw new $c_s_MatchError(xs$2);
    }
  }
  this.fl = ys$1;
  this.dC = new $c_Lgrade_Moments(this.fl, this.aW);
}
$p = $c_Lgrade_Scores.prototype = new $h_O();
$p.constructor = $c_Lgrade_Scores;
/** @constructor */
function $h_Lgrade_Scores() {
}
$h_Lgrade_Scores.prototype = $p;
$p.hn = (function(k) {
  if ((k <= 0)) {
    var $x_2 = new $ac_I(0);
  } else {
    var array = new $ac_I(k);
    var i = 0;
    while ((i < k)) {
      array.a[i] = 1;
      i = ((1 + i) | 0);
    }
    var $x_2 = array;
  }
  if ((k <= 0)) {
    var $x_1 = new $ac_I(0);
  } else {
    var array$1 = new $ac_I(k);
    var i$1 = 0;
    while ((i$1 < k)) {
      array$1.a[i$1] = this.aN;
      i$1 = ((1 + i$1) | 0);
    }
    var $x_1 = array$1;
  }
  var oracle = $p_Lgrade_Scores__optimize__AI__AI__Z__s_Option(this, $x_2, $x_1, false).ds();
  var xs = this.bL;
  var f = ((_$3) => ((+_$3) / this.ch));
  var len = xs.a.length;
  var ys = new $ac_D(len);
  if ((len > 0)) {
    var i$2 = 0;
    if ((xs instanceof $ac_O)) {
      while ((i$2 < len)) {
        var $x_3 = i$2;
        var x0 = xs.a[i$2];
        ys.a[$x_3] = (+f(x0));
        i$2 = ((1 + i$2) | 0);
      }
    } else if ((xs instanceof $ac_I)) {
      while ((i$2 < len)) {
        var $x_4 = i$2;
        var x0$1 = xs.a[i$2];
        ys.a[$x_4] = (+f(x0$1));
        i$2 = ((1 + i$2) | 0);
      }
    } else if ((xs !== null)) {
      while ((i$2 < len)) {
        var $x_5 = i$2;
        var x0$2 = xs.a[i$2];
        ys.a[$x_5] = (+f(x0$2));
        i$2 = ((1 + i$2) | 0);
      }
    } else if ((xs instanceof $ac_J)) {
      while ((i$2 < len)) {
        var $x_6 = i$2;
        var t = xs.a[i$2];
        var lo = t.c;
        var hi = t.d;
        ys.a[$x_6] = (+f(new $c_RTLong(lo, hi)));
        i$2 = ((1 + i$2) | 0);
      }
    } else if ((xs instanceof $ac_F)) {
      while ((i$2 < len)) {
        var $x_7 = i$2;
        var x0$3 = xs.a[i$2];
        ys.a[$x_7] = (+f(x0$3));
        i$2 = ((1 + i$2) | 0);
      }
    } else if ((xs instanceof $ac_C)) {
      while ((i$2 < len)) {
        var $x_8 = i$2;
        var x0$4 = xs.a[i$2];
        ys.a[$x_8] = (+f($bC(x0$4)));
        i$2 = ((1 + i$2) | 0);
      }
    } else if ((xs instanceof $ac_B)) {
      while ((i$2 < len)) {
        var $x_9 = i$2;
        var x0$5 = xs.a[i$2];
        ys.a[$x_9] = (+f(x0$5));
        i$2 = ((1 + i$2) | 0);
      }
    } else if ((xs instanceof $ac_S)) {
      while ((i$2 < len)) {
        var $x_10 = i$2;
        var x0$6 = xs.a[i$2];
        ys.a[$x_10] = (+f(x0$6));
        i$2 = ((1 + i$2) | 0);
      }
    } else if ((xs instanceof $ac_Z)) {
      while ((i$2 < len)) {
        var $x_11 = i$2;
        var x0$7 = xs.a[i$2];
        ys.a[$x_11] = (+f(x0$7));
        i$2 = ((1 + i$2) | 0);
      }
    } else {
      throw new $c_s_MatchError(xs);
    }
  }
  var lex = $p_Llex1dx_Lex$__clusterImpl__AD__I__AD__Llex1dx_Options__Llex1dx_Result($m_Llex1dx_Lex$(), ys, k, null, new $c_Llex1dx_Options($s_Llex1dx_Mode$__Exact__Llex1dx_Mode(), 1.0E-11, 0, 0, $s_Llex1dx_Solver$__Ckmeans__Llex1dx_Solver()));
  var this$12 = new $c_sc_Iterator$$anon$9($m_s_IArray$package$IArray$().ii(lex.cl), new $c_sjsr_AnonFunction1_$$Lambda$3aa60c34ef08a878abffbf4628007cc68fa3c7ab(((index) => {
    var index$1 = (index | 0);
    return $m_ju_Arrays$().gc(this.aW, index$1);
  })));
  if ((this$12.E() >= 0)) {
    var destination = new $ac_I(this$12.E());
    $f_sc_IterableOnceOps__copyToArray__O__I__I__I(this$12, destination, 0, 2147483647);
    var cuts = destination;
  } else {
    var capacity = 0;
    var size = 0;
    var jsElems = null;
    capacity = 0;
    size = 0;
    jsElems = [];
    while (this$12.g()) {
      var elem = this$12.e();
      var unboxedElem = ((elem === null) ? 0 : elem);
      jsElems.push(unboxedElem);
    }
    var cuts = new $ac_I(new Int32Array(jsElems));
  }
  if ((cuts.a.length !== ((1 + k) | 0))) {
    var $x_12 = true;
  } else {
    _return: {
      var i$3 = 0;
      while ((i$3 < cuts.a.length)) {
        if ((cuts.a[i$3] < 0)) {
          var $x_13 = i$3;
          break _return;
        }
        i$3 = ((1 + i$3) | 0);
      }
      var $x_13 = (-1);
    }
    var $x_12 = ($x_13 >= 0);
  }
  if ($x_12) {
    return new $c_T2(oracle, "weighted-atom DP");
  } else {
    var candidate = new $c_Lgrade_Fit(cuts, 0);
    var a$1 = $p_Lgrade_Scores__costOf__Lgrade_Fit__D(this, candidate);
    var b = $p_Lgrade_Scores__costOf__Lgrade_Fit__D(this, oracle);
    var x = (a$1 - b);
    if (((+Math.abs(x)) <= (32.0 * $m_jl_Math$().gG((+Math.max(a$1, b)))))) {
      return new $c_T2(candidate, "lex1dx 0.1.5 \u00b7 cross-checked");
    } else {
      return ((a$1 < b) ? new $c_T2(candidate, "lex1dx 0.1.5 \u00b7 lower verified SSE") : new $c_T2(oracle, "weighted-atom DP \u00b7 lower verified SSE"));
    }
  }
});
$p.iO = (function(lo, hi, reference) {
  if ((!(((lo.a.length === hi.a.length) && (lo.a.length !== 0)) && (lo.a.length <= 15)))) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), "requirement failed: Use 1 to 15 grades.");
  }
  var this$5 = $m_sc_ArrayOps$().fb(lo);
  var res = true;
  var it = this$5.m();
  while ((res && it.g())) {
    var x0 = it.e();
    var j = (x0 | 0);
    res = ((((lo.a[j] >= 1) && (hi.a[j] >= 0)) && (lo.a[j] <= this.aN)) && (hi.a[j] <= this.aN));
  }
  if ((!res)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), "requirement failed: Grade counts must be within the class size and minima must be at least one.");
  }
  if ((!(lo.a.length <= this.V))) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), (("requirement failed: " + ((("Only " + this.V) + " distinct scores are available. Use at most ") + this.V)) + " grades."));
  }
  if (((($f_sc_IterableOnceOps__sum__s_math_Numeric__O($m_s_Predef$().fk(lo), $m_s_math_Numeric$IntIsIntegral$()) | 0) <= this.aN) && (($f_sc_IterableOnceOps__sum__s_math_Numeric__O($m_s_Predef$().fk(hi), $m_s_math_Numeric$IntIsIntegral$()) | 0) >= this.aN))) {
    var this$11 = $m_sc_ArrayOps$().fb(lo);
    var res$1 = true;
    var it$1 = this$11.m();
    while ((res$1 && it$1.g())) {
      var x0$1 = it$1.e();
      var j$1 = (x0$1 | 0);
      res$1 = (lo.a[j$1] <= hi.a[j$1]);
    }
    var integerFeasible = res$1;
  } else {
    var integerFeasible = false;
  }
  var hard = (integerFeasible ? $p_Lgrade_Scores__optimize__AI__AI__Z__s_Option(this, lo, hi, false) : $m_s_None$());
  if ((hard instanceof $c_s_Some)) {
    return new $c_Lgrade_Solution(hard.bP, reference.Y, "feasible", reference.a0);
  }
  if (($m_s_None$() === hard)) {
    var fit$2 = $p_Lgrade_Scores__optimize__AI__AI__Z__s_Option(this, lo, hi, true).ds();
    var reason = (integerFeasible ? "ties" : "counts");
    return new $c_Lgrade_Solution(fit$2, reference.Y, reason, reference.a0);
  }
  throw new $c_s_MatchError(hard);
});
$p.j4 = (function(size, lo, hi) {
  var y = ((lo - size) | 0);
  var y$1 = ((size - hi) | 0);
  return ((((y < 0) ? 0 : y) + ((y$1 < 0) ? 0 : y$1)) | 0);
});
var $d_Lgrade_Scores = new $TypeData().i($c_Lgrade_Scores, "grade.Scores", ({
  bg: 1
}));
/** @constructor */
function $c_jl_FloatingPointBits$() {
  this.gK = false;
  this.cD = null;
  this.bn = null;
  this.dE = null;
  this.eq = false;
  this.er = 0;
  this.es = 0;
  this.gL = null;
  $n_jl_FloatingPointBits$ = this;
  this.gK = true;
  this.cD = new ArrayBuffer(8);
  this.bn = new Int32Array(this.cD, 0, 2);
  new Float32Array(this.cD, 0, 2);
  this.dE = new Float64Array(this.cD, 0, 1);
  this.bn[0] = 16909060;
  this.eq = ((new Int8Array(this.cD, 0, 8)[0] | 0) === 1);
  this.er = (this.eq ? 0 : 1);
  this.es = (this.eq ? 1 : 0);
  this.gL = null;
}
$p = $c_jl_FloatingPointBits$.prototype = new $h_O();
$p.constructor = $c_jl_FloatingPointBits$;
/** @constructor */
function $h_jl_FloatingPointBits$() {
}
$h_jl_FloatingPointBits$.prototype = $p;
$p.fd = (function(value) {
  var iv = ((value | 0.0) | 0);
  if (((iv === value) && ((1.0 / value) !== (-Infinity)))) {
    return iv;
  } else {
    this.dE[0] = value;
    return ((this.bn[0] | 0) ^ (this.bn[1] | 0));
  }
});
$p.il = (function(bits) {
  this.bn[this.er] = bits.d;
  this.bn[this.es] = bits.c;
  return (+this.dE[0]);
});
$p.hL = (function(value) {
  this.dE[0] = value;
  var value$1 = (this.bn[this.er] | 0);
  return new $c_RTLong((this.bn[this.es] | 0), value$1);
});
var $d_jl_FloatingPointBits$ = new $TypeData().i($c_jl_FloatingPointBits$, "java.lang.FloatingPointBits$", ({
  br: 1
}));
var $n_jl_FloatingPointBits$;
function $m_jl_FloatingPointBits$() {
  if ((!$n_jl_FloatingPointBits$)) {
    $n_jl_FloatingPointBits$ = new $c_jl_FloatingPointBits$();
  }
  return $n_jl_FloatingPointBits$;
}
/** @constructor */
function $c_jl_Math$() {
}
$p = $c_jl_Math$.prototype = new $h_O();
$p.constructor = $c_jl_Math$;
/** @constructor */
function $h_jl_Math$() {
}
$h_jl_Math$.prototype = $p;
$p.iH = (function(a) {
  var r = (+Math.round(a));
  return (((a === (r - 0.5)) && (((r & 1) | 0) !== 0)) ? (r - 1.0) : r);
});
$p.iA = (function(a) {
  if (((a !== a) || (a === Infinity))) {
    return a;
  } else if ((a === (-0))) {
    return 4.9E-324;
  } else {
    var t = $m_jl_FloatingPointBits$().hL(a);
    var lo = t.c;
    var hi = t.d;
    if ((a > 0.0)) {
      var lo$1 = ((1 + lo) | 0);
      var rbits__lo = lo$1;
      var rbits__hi = ((lo$1 === 0) ? ((1 + hi) | 0) : hi);
    } else {
      var lo$2 = (((-1) + lo) | 0);
      var rbits__lo = lo$2;
      var rbits__hi = ((lo$2 !== (-1)) ? hi : (((-1) + hi) | 0));
    }
    return $m_jl_FloatingPointBits$().il(new $c_RTLong(rbits__lo, rbits__hi));
  }
});
$p.gG = (function(a) {
  var absa = (+Math.abs(a));
  return ((absa === Infinity) ? Infinity : ((absa === 1.7976931348623157E308) ? 1.99584030953472E292 : (this.iA(absa) - absa)));
});
var $d_jl_Math$ = new $TypeData().i($c_jl_Math$, "java.lang.Math$", ({
  bu: 1
}));
var $n_jl_Math$;
function $m_jl_Math$() {
  if ((!$n_jl_Math$)) {
    $n_jl_Math$ = new $c_jl_Math$();
  }
  return $n_jl_Math$;
}
function $p_jl_System$SystemProperties$__loadSystemProperties__O($thiz) {
  var result = ({});
  result["java.version"] = "1.8";
  result["java.vm.specification.version"] = "1.8";
  result["java.vm.specification.vendor"] = "Oracle Corporation";
  result["java.vm.specification.name"] = "Java Virtual Machine Specification";
  result["java.vm.name"] = "Scala.js";
  result["java.vm.version"] = "1.19.0";
  result["java.specification.version"] = "1.8";
  result["java.specification.vendor"] = "Oracle Corporation";
  result["java.specification.name"] = "Java Platform API Specification";
  result["file.separator"] = "/";
  result["path.separator"] = ":";
  result["line.separator"] = "\n";
  return result;
}
/** @constructor */
function $c_jl_System$SystemProperties$() {
  this.et = null;
  this.fm = null;
  $n_jl_System$SystemProperties$ = this;
  this.et = $p_jl_System$SystemProperties$__loadSystemProperties__O(this);
  this.fm = null;
}
$p = $c_jl_System$SystemProperties$.prototype = new $h_O();
$p.constructor = $c_jl_System$SystemProperties$;
/** @constructor */
function $h_jl_System$SystemProperties$() {
}
$h_jl_System$SystemProperties$.prototype = $p;
$p.go = (function(key, default$1) {
  if ((this.et !== null)) {
    var dict = this.et;
    return ((!(!$m_jl_Utils$Cache$().fo.call(dict, key))) ? dict[key] : default$1);
  } else {
    return this.fm.go(key, default$1);
  }
});
var $d_jl_System$SystemProperties$ = new $TypeData().i($c_jl_System$SystemProperties$, "java.lang.System$SystemProperties$", ({
  bE: 1
}));
var $n_jl_System$SystemProperties$;
function $m_jl_System$SystemProperties$() {
  if ((!$n_jl_System$SystemProperties$)) {
    $n_jl_System$SystemProperties$ = new $c_jl_System$SystemProperties$();
  }
  return $n_jl_System$SystemProperties$;
}
/** @constructor */
function $c_jl_Utils$Cache$() {
  this.fo = null;
  $n_jl_Utils$Cache$ = this;
  this.fo = Object.prototype.hasOwnProperty;
}
$p = $c_jl_Utils$Cache$.prototype = new $h_O();
$p.constructor = $c_jl_Utils$Cache$;
/** @constructor */
function $h_jl_Utils$Cache$() {
}
$h_jl_Utils$Cache$.prototype = $p;
var $d_jl_Utils$Cache$ = new $TypeData().i($c_jl_Utils$Cache$, "java.lang.Utils$Cache$", ({
  bG: 1
}));
var $n_jl_Utils$Cache$;
function $m_jl_Utils$Cache$() {
  if ((!$n_jl_Utils$Cache$)) {
    $n_jl_Utils$Cache$ = new $c_jl_Utils$Cache$();
  }
  return $n_jl_Utils$Cache$;
}
function $f_jl_Void__equals__O__Z($thiz, that) {
  return ($thiz === that);
}
function $f_jl_Void__hashCode__I($thiz) {
  return 0;
}
function $f_jl_Void__toString__T($thiz) {
  return "undefined";
}
function $isArrayOf_jl_Void(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.ay)));
}
var $d_jl_Void = new $TypeData().i(0, "java.lang.Void", ({
  ay: 1
}), ((x) => (x === (void 0))));
function $p_jl_reflect_Array$__mismatch__O__E($thiz, array) {
  throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), "argument type mismatch");
}
function $p_jl_reflect_Array$__rec$1__jl_Class__I__AI__O($thiz, componentType, offset, dimensions$1) {
  var length = dimensions$1.a[offset];
  var result = componentType.r.U(length);
  var innerOffset = ((1 + offset) | 0);
  if ((innerOffset < dimensions$1.a.length)) {
    var innerComponentType = componentType.r.Q();
    var i = 0;
    while ((i !== length)) {
      result.a[i] = $p_jl_reflect_Array$__rec$1__jl_Class__I__AI__O($thiz, innerComponentType, innerOffset, dimensions$1);
      i = ((1 + i) | 0);
    }
  }
  return result;
}
/** @constructor */
function $c_jl_reflect_Array$() {
}
$p = $c_jl_reflect_Array$.prototype = new $h_O();
$p.constructor = $c_jl_reflect_Array$;
/** @constructor */
function $h_jl_reflect_Array$() {
}
$h_jl_reflect_Array$.prototype = $p;
$p.f = (function(componentType, dimensions) {
  var len = dimensions.a.length;
  if ((len === 0)) {
    throw $ct_jl_IllegalArgumentException__(new $c_jl_IllegalArgumentException());
  }
  var outermostComponentType = componentType;
  var i = 1;
  while ((i !== len)) {
    outermostComponentType = $objectGetClass(outermostComponentType.r.U(0));
    i = ((1 + i) | 0);
  }
  return $p_jl_reflect_Array$__rec$1__jl_Class__I__AI__O(this, outermostComponentType, 0, dimensions);
});
$p.X = (function(array) {
  return ((array instanceof $ac_O) ? array.a.length : ((array instanceof $ac_Z) ? array.a.length : ((array instanceof $ac_C) ? array.a.length : ((array instanceof $ac_B) ? array.a.length : ((array instanceof $ac_S) ? array.a.length : ((array instanceof $ac_I) ? array.a.length : ((array instanceof $ac_J) ? array.a.length : ((array instanceof $ac_F) ? array.a.length : ((array instanceof $ac_D) ? array.a.length : $p_jl_reflect_Array$__mismatch__O__E(this, array))))))))));
});
var $d_jl_reflect_Array$ = new $TypeData().i($c_jl_reflect_Array$, "java.lang.reflect.Array$", ({
  bH: 1
}));
var $n_jl_reflect_Array$;
function $m_jl_reflect_Array$() {
  if ((!$n_jl_reflect_Array$)) {
    $n_jl_reflect_Array$ = new $c_jl_reflect_Array$();
  }
  return $n_jl_reflect_Array$;
}
/** @constructor */
function $c_ju_Arrays$() {
}
$p = $c_ju_Arrays$.prototype = new $h_O();
$p.constructor = $c_ju_Arrays$;
/** @constructor */
function $h_ju_Arrays$() {
}
$h_ju_Arrays$.prototype = $p;
$p.iU = (function(a) {
  var comparator = $m_ju_internal_GenericArrayOps$IntArrayOps$();
  var ops = $m_ju_internal_GenericArrayOps$IntArrayOps$();
  var end = a.a.length;
  if ((end > 16)) {
    this.am(a, new $ac_I(a.a.length), 0, end, comparator, ops);
  } else {
    this.au(a, 0, end, comparator, ops);
  }
});
$p.iT = (function(a, fromIndex, toIndex) {
  var comparator = $m_ju_internal_GenericArrayOps$IntArrayOps$();
  var ops = $m_ju_internal_GenericArrayOps$IntArrayOps$();
  if ((fromIndex > toIndex)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), (((("fromIndex(" + fromIndex) + ") > toIndex(") + toIndex) + ")"));
  }
  if ((((toIndex - fromIndex) | 0) > 16)) {
    this.am(a, new $ac_I(a.a.length), fromIndex, toIndex, comparator, ops);
  } else {
    this.au(a, fromIndex, toIndex, comparator, ops);
  }
});
$p.iW = (function(a) {
  var comparator = $m_ju_internal_GenericArrayOps$LongArrayOps$();
  var ops = $m_ju_internal_GenericArrayOps$LongArrayOps$();
  var end = a.a.length;
  if ((end > 16)) {
    this.am(a, new $ac_J(a.a.length), 0, end, comparator, ops);
  } else {
    this.au(a, 0, end, comparator, ops);
  }
});
$p.iV = (function(a, fromIndex, toIndex) {
  var comparator = $m_ju_internal_GenericArrayOps$LongArrayOps$();
  var ops = $m_ju_internal_GenericArrayOps$LongArrayOps$();
  if ((fromIndex > toIndex)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), (((("fromIndex(" + fromIndex) + ") > toIndex(") + toIndex) + ")"));
  }
  if ((((toIndex - fromIndex) | 0) > 16)) {
    this.am(a, new $ac_J(a.a.length), fromIndex, toIndex, comparator, ops);
  } else {
    this.au(a, fromIndex, toIndex, comparator, ops);
  }
});
$p.iY = (function(a) {
  var comparator = $m_ju_internal_GenericArrayOps$ShortArrayOps$();
  var ops = $m_ju_internal_GenericArrayOps$ShortArrayOps$();
  var end = a.a.length;
  if ((end > 16)) {
    this.am(a, new $ac_S(a.a.length), 0, end, comparator, ops);
  } else {
    this.au(a, 0, end, comparator, ops);
  }
});
$p.iX = (function(a, fromIndex, toIndex) {
  var comparator = $m_ju_internal_GenericArrayOps$ShortArrayOps$();
  var ops = $m_ju_internal_GenericArrayOps$ShortArrayOps$();
  if ((fromIndex > toIndex)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), (((("fromIndex(" + fromIndex) + ") > toIndex(") + toIndex) + ")"));
  }
  if ((((toIndex - fromIndex) | 0) > 16)) {
    this.am(a, new $ac_S(a.a.length), fromIndex, toIndex, comparator, ops);
  } else {
    this.au(a, fromIndex, toIndex, comparator, ops);
  }
});
$p.iS = (function(a) {
  var comparator = $m_ju_internal_GenericArrayOps$CharArrayOps$();
  var ops = $m_ju_internal_GenericArrayOps$CharArrayOps$();
  var end = a.a.length;
  if ((end > 16)) {
    this.am(a, new $ac_C(a.a.length), 0, end, comparator, ops);
  } else {
    this.au(a, 0, end, comparator, ops);
  }
});
$p.iR = (function(a, fromIndex, toIndex) {
  var comparator = $m_ju_internal_GenericArrayOps$CharArrayOps$();
  var ops = $m_ju_internal_GenericArrayOps$CharArrayOps$();
  if ((fromIndex > toIndex)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), (((("fromIndex(" + fromIndex) + ") > toIndex(") + toIndex) + ")"));
  }
  if ((((toIndex - fromIndex) | 0) > 16)) {
    this.am(a, new $ac_C(a.a.length), fromIndex, toIndex, comparator, ops);
  } else {
    this.au(a, fromIndex, toIndex, comparator, ops);
  }
});
$p.iQ = (function(a) {
  var comparator = $m_ju_internal_GenericArrayOps$ByteArrayOps$();
  var ops = $m_ju_internal_GenericArrayOps$ByteArrayOps$();
  var end = a.a.length;
  if ((end > 16)) {
    this.am(a, new $ac_B(a.a.length), 0, end, comparator, ops);
  } else {
    this.au(a, 0, end, comparator, ops);
  }
});
$p.iP = (function(a, fromIndex, toIndex) {
  var comparator = $m_ju_internal_GenericArrayOps$ByteArrayOps$();
  var ops = $m_ju_internal_GenericArrayOps$ByteArrayOps$();
  if ((fromIndex > toIndex)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), (((("fromIndex(" + fromIndex) + ") > toIndex(") + toIndex) + ")"));
  }
  if ((((toIndex - fromIndex) | 0) > 16)) {
    this.am(a, new $ac_B(a.a.length), fromIndex, toIndex, comparator, ops);
  } else {
    this.au(a, fromIndex, toIndex, comparator, ops);
  }
});
$p.fg = (function(a) {
  var comparator = $m_ju_internal_GenericArrayOps$DoubleArrayOps$();
  var ops = $m_ju_internal_GenericArrayOps$DoubleArrayOps$();
  var end = a.a.length;
  if ((end > 16)) {
    this.am(a, new $ac_D(a.a.length), 0, end, comparator, ops);
  } else {
    this.au(a, 0, end, comparator, ops);
  }
});
$p.fh = (function(array, comparator) {
  var comparator$1 = ((comparator === null) ? $m_ju_Arrays$NaturalComparator$() : comparator);
  var ops = $m_ju_internal_GenericArrayOps$ReusableAnyRefArrayOps$();
  var end = array.a.length;
  if ((end > 16)) {
    this.am(array, $objectGetClass(array).r.Q().r.U(array.a.length), 0, end, comparator$1, ops);
  } else {
    this.au(array, 0, end, comparator$1, ops);
  }
});
$p.iZ = (function(array, fromIndex, toIndex, comparator) {
  var comparator$1 = ((comparator === null) ? $m_ju_Arrays$NaturalComparator$() : comparator);
  var ops = $m_ju_internal_GenericArrayOps$ReusableAnyRefArrayOps$();
  if ((fromIndex > toIndex)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), (((("fromIndex(" + fromIndex) + ") > toIndex(") + toIndex) + ")"));
  }
  if ((((toIndex - fromIndex) | 0) > 16)) {
    this.am(array, $objectGetClass(array).r.Q().r.U(array.a.length), fromIndex, toIndex, comparator$1, ops);
  } else {
    this.au(array, fromIndex, toIndex, comparator$1, ops);
  }
});
$p.am = (function(a, temp, start, end, comparator, ops) {
  var length = ((end - start) | 0);
  if ((length > 16)) {
    var middle = ((start + ((length / 2) | 0)) | 0);
    this.am(a, temp, start, middle, comparator, ops);
    this.am(a, temp, middle, end, comparator, ops);
    var outIndex = start;
    var leftInIndex = start;
    var rightInIndex = middle;
    while ((outIndex < end)) {
      if (((leftInIndex < middle) && ((rightInIndex >= end) || (comparator.S(ops.aa(a, leftInIndex), ops.aa(a, rightInIndex)) <= 0)))) {
        ops.aL(temp, outIndex, ops.aa(a, leftInIndex));
        leftInIndex = ((1 + leftInIndex) | 0);
      } else {
        ops.aL(temp, outIndex, ops.aa(a, rightInIndex));
        rightInIndex = ((1 + rightInIndex) | 0);
      }
      outIndex = ((1 + outIndex) | 0);
    }
    temp.j(start, a, start, length);
  } else {
    this.au(a, start, end, comparator, ops);
  }
});
$p.au = (function(a, start, end, comparator, ops) {
  var n = ((end - start) | 0);
  if ((n >= 2)) {
    var aStart = ops.aa(a, start);
    var aStartPlusOne = ops.aa(a, ((1 + start) | 0));
    if ((comparator.S(aStart, aStartPlusOne) > 0)) {
      ops.aL(a, start, aStartPlusOne);
      ops.aL(a, ((1 + start) | 0), aStart);
    }
    var m = 2;
    while ((m < n)) {
      var next = ops.aa(a, ((start + m) | 0));
      if ((comparator.S(next, ops.aa(a, (((-1) + ((start + m) | 0)) | 0))) < 0)) {
        var iA = start;
        var iB = (((-1) + ((start + m) | 0)) | 0);
        while ((((iB - iA) | 0) > 1)) {
          var ix = ((((iA + iB) | 0) >>> 1) | 0);
          if ((comparator.S(next, ops.aa(a, ix)) < 0)) {
            iB = ix;
          } else {
            iA = ix;
          }
        }
        var ix$2 = ((iA + ((comparator.S(next, ops.aa(a, iA)) < 0) ? 0 : 1)) | 0);
        var i = ((start + m) | 0);
        while ((i > ix$2)) {
          ops.aL(a, i, ops.aa(a, (((-1) + i) | 0)));
          i = (((-1) + i) | 0);
        }
        ops.aL(a, ix$2, next);
      }
      m = ((1 + m) | 0);
    }
  }
});
$p.gc = (function(a, key) {
  var startIndex = 0;
  var endIndex = a.a.length;
  while (true) {
    if ((startIndex === endIndex)) {
      return (((-1) - startIndex) | 0);
    } else {
      var mid = ((((startIndex + endIndex) | 0) >>> 1) | 0);
      var elem = a.a[mid];
      var cmp = ((key === elem) ? 0 : ((key < elem) ? (-1) : 1));
      if ((cmp < 0)) {
        endIndex = mid;
      } else if ((cmp === 0)) {
        return mid;
      } else {
        startIndex = ((1 + mid) | 0);
      }
    }
  }
});
$p.hT = (function(a, b) {
  if ((a === b)) {
    return true;
  }
  if (((a === null) || (b === null))) {
    return false;
  }
  var len = a.a.length;
  if ((b.a.length !== len)) {
    return false;
  }
  var i = 0;
  while ((i !== len)) {
    var i$1 = i;
    var t = a.a[i$1];
    var lo = t.c;
    var hi = t.d;
    var i$2 = i;
    var t$1 = b.a[i$2];
    var lo$1 = t$1.c;
    var hi$1 = t$1.d;
    if ((!((lo === lo$1) && (hi === hi$1)))) {
      return false;
    }
    i = ((1 + i) | 0);
  }
  return true;
});
$p.f7 = (function(a, b) {
  if ((a === b)) {
    return true;
  }
  if (((a === null) || (b === null))) {
    return false;
  }
  var len = a.a.length;
  if ((b.a.length !== len)) {
    return false;
  }
  var i = 0;
  while ((i !== len)) {
    var i$1 = i;
    var $x_1 = a.a[i$1];
    var i$2 = i;
    if ((!($x_1 === b.a[i$2]))) {
      return false;
    }
    i = ((1 + i) | 0);
  }
  return true;
});
$p.hU = (function(a, b) {
  if ((a === b)) {
    return true;
  }
  if (((a === null) || (b === null))) {
    return false;
  }
  var len = a.a.length;
  if ((b.a.length !== len)) {
    return false;
  }
  var i = 0;
  while ((i !== len)) {
    var i$1 = i;
    var $x_1 = a.a[i$1];
    var i$2 = i;
    if ((!($x_1 === b.a[i$2]))) {
      return false;
    }
    i = ((1 + i) | 0);
  }
  return true;
});
$p.gl = (function(a, b) {
  if ((a === b)) {
    return true;
  }
  if (((a === null) || (b === null))) {
    return false;
  }
  var len = a.a.length;
  if ((b.a.length !== len)) {
    return false;
  }
  var i = 0;
  while ((i !== len)) {
    var i$1 = i;
    var $x_1 = a.a[i$1];
    var i$2 = i;
    if ((!($x_1 === b.a[i$2]))) {
      return false;
    }
    i = ((1 + i) | 0);
  }
  return true;
});
$p.hQ = (function(a, b) {
  if ((a === b)) {
    return true;
  }
  if (((a === null) || (b === null))) {
    return false;
  }
  var len = a.a.length;
  if ((b.a.length !== len)) {
    return false;
  }
  var i = 0;
  while ((i !== len)) {
    var i$1 = i;
    var $x_1 = a.a[i$1];
    var i$2 = i;
    if ((!($x_1 === b.a[i$2]))) {
      return false;
    }
    i = ((1 + i) | 0);
  }
  return true;
});
$p.hV = (function(a, b) {
  if ((a === b)) {
    return true;
  }
  if (((a === null) || (b === null))) {
    return false;
  }
  var len = a.a.length;
  if ((b.a.length !== len)) {
    return false;
  }
  var i = 0;
  while ((i !== len)) {
    var i$1 = i;
    var $x_1 = a.a[i$1];
    var i$2 = i;
    if ((!($x_1 === b.a[i$2]))) {
      return false;
    }
    i = ((1 + i) | 0);
  }
  return true;
});
$p.hR = (function(a, b) {
  if ((a === b)) {
    return true;
  }
  if (((a === null) || (b === null))) {
    return false;
  }
  var len = a.a.length;
  if ((b.a.length !== len)) {
    return false;
  }
  var i = 0;
  while ((i !== len)) {
    var i$1 = i;
    var $x_1 = a.a[i$1];
    var i$2 = i;
    if ((!Object.is($x_1, b.a[i$2]))) {
      return false;
    }
    i = ((1 + i) | 0);
  }
  return true;
});
$p.hS = (function(a, b) {
  if ((a === b)) {
    return true;
  }
  if (((a === null) || (b === null))) {
    return false;
  }
  var len = a.a.length;
  if ((b.a.length !== len)) {
    return false;
  }
  var i = 0;
  while ((i !== len)) {
    var i$1 = i;
    var $x_1 = a.a[i$1];
    var i$2 = i;
    if ((!Object.is($x_1, b.a[i$2]))) {
      return false;
    }
    i = ((1 + i) | 0);
  }
  return true;
});
$p.i0 = (function(a, value) {
  var toIndex = a.a.length;
  var i = 0;
  while ((i !== toIndex)) {
    var i$1 = i;
    a.a[i$1] = value;
    i = ((1 + i) | 0);
  }
});
$p.i2 = (function(a, value) {
  var toIndex = a.a.length;
  var i = 0;
  while ((i !== toIndex)) {
    var i$1 = i;
    a.a[i$1] = value;
    i = ((1 + i) | 0);
  }
});
$p.i1 = (function(a, fromIndex, toIndex, value) {
  if ((fromIndex > toIndex)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), (((("fromIndex(" + fromIndex) + ") > toIndex(") + toIndex) + ")"));
  }
  var i$1 = fromIndex;
  while ((i$1 !== toIndex)) {
    var i$2 = i$1;
    a.a[i$2] = value;
    i$1 = ((1 + i$1) | 0);
  }
});
$p.I = (function(original, newLength) {
  if ((newLength < 0)) {
    throw new $c_jl_NegativeArraySizeException();
  }
  var b = original.a.length;
  var copyLength = ((newLength < b) ? newLength : b);
  var ret = $objectGetClass(original).r.Q().r.U(newLength);
  original.j(0, ret, 0, copyLength);
  return ret;
});
$p.gj = (function(original, newLength, newType) {
  if ((newLength < 0)) {
    throw new $c_jl_NegativeArraySizeException();
  }
  var b = original.a.length;
  var copyLength = ((newLength < b) ? newLength : b);
  var ret = newType.r.Q().r.U(newLength);
  original.j(0, ret, 0, copyLength);
  return ret;
});
$p.ge = (function(original, newLength) {
  if ((newLength < 0)) {
    throw new $c_jl_NegativeArraySizeException();
  }
  var b = original.a.length;
  var copyLength = ((newLength < b) ? newLength : b);
  var ret = new $ac_B(newLength);
  original.j(0, ret, 0, copyLength);
  return ret;
});
$p.gh = (function(original, newLength) {
  if ((newLength < 0)) {
    throw new $c_jl_NegativeArraySizeException();
  }
  var b = original.a.length;
  var copyLength = ((newLength < b) ? newLength : b);
  var ret = new $ac_S(newLength);
  original.j(0, ret, 0, copyLength);
  return ret;
});
$p.dn = (function(original, newLength) {
  if ((newLength < 0)) {
    throw new $c_jl_NegativeArraySizeException();
  }
  var b = original.a.length;
  var copyLength = ((newLength < b) ? newLength : b);
  var ret = new $ac_I(newLength);
  original.j(0, ret, 0, copyLength);
  return ret;
});
$p.gg = (function(original, newLength) {
  if ((newLength < 0)) {
    throw new $c_jl_NegativeArraySizeException();
  }
  var b = original.a.length;
  var copyLength = ((newLength < b) ? newLength : b);
  var ret = new $ac_J(newLength);
  original.j(0, ret, 0, copyLength);
  return ret;
});
$p.gf = (function(original, newLength) {
  if ((newLength < 0)) {
    throw new $c_jl_NegativeArraySizeException();
  }
  var b = original.a.length;
  var copyLength = ((newLength < b) ? newLength : b);
  var ret = new $ac_C(newLength);
  original.j(0, ret, 0, copyLength);
  return ret;
});
$p.hx = (function(original, newLength) {
  if ((newLength < 0)) {
    throw new $c_jl_NegativeArraySizeException();
  }
  var b = original.a.length;
  var copyLength = ((newLength < b) ? newLength : b);
  var ret = new $ac_F(newLength);
  original.j(0, ret, 0, copyLength);
  return ret;
});
$p.e7 = (function(original, newLength) {
  if ((newLength < 0)) {
    throw new $c_jl_NegativeArraySizeException();
  }
  var b = original.a.length;
  var copyLength = ((newLength < b) ? newLength : b);
  var ret = new $ac_D(newLength);
  original.j(0, ret, 0, copyLength);
  return ret;
});
$p.gi = (function(original, newLength) {
  if ((newLength < 0)) {
    throw new $c_jl_NegativeArraySizeException();
  }
  var b = original.a.length;
  var copyLength = ((newLength < b) ? newLength : b);
  var ret = new $ac_Z(newLength);
  original.j(0, ret, 0, copyLength);
  return ret;
});
$p.N = (function(original, from, to) {
  if ((from > to)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), ((from + " > ") + to));
  }
  var len = original.a.length;
  var retLength = ((to - from) | 0);
  var b = ((len - from) | 0);
  var copyLength = ((retLength < b) ? retLength : b);
  var ret = $objectGetClass(original).r.Q().r.U(retLength);
  original.j(from, ret, 0, copyLength);
  return ret;
});
$p.hy = (function(original, start, end) {
  if ((start > end)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), ((start + " > ") + end));
  }
  var len = original.a.length;
  var retLength = ((end - start) | 0);
  var b = ((len - start) | 0);
  var copyLength = ((retLength < b) ? retLength : b);
  var ret = new $ac_B(retLength);
  original.j(start, ret, 0, copyLength);
  return ret;
});
$p.hE = (function(original, start, end) {
  if ((start > end)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), ((start + " > ") + end));
  }
  var len = original.a.length;
  var retLength = ((end - start) | 0);
  var b = ((len - start) | 0);
  var copyLength = ((retLength < b) ? retLength : b);
  var ret = new $ac_S(retLength);
  original.j(start, ret, 0, copyLength);
  return ret;
});
$p.hC = (function(original, start, end) {
  if ((start > end)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), ((start + " > ") + end));
  }
  var len = original.a.length;
  var retLength = ((end - start) | 0);
  var b = ((len - start) | 0);
  var copyLength = ((retLength < b) ? retLength : b);
  var ret = new $ac_I(retLength);
  original.j(start, ret, 0, copyLength);
  return ret;
});
$p.hD = (function(original, start, end) {
  if ((start > end)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), ((start + " > ") + end));
  }
  var len = original.a.length;
  var retLength = ((end - start) | 0);
  var b = ((len - start) | 0);
  var copyLength = ((retLength < b) ? retLength : b);
  var ret = new $ac_J(retLength);
  original.j(start, ret, 0, copyLength);
  return ret;
});
$p.hz = (function(original, start, end) {
  if ((start > end)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), ((start + " > ") + end));
  }
  var len = original.a.length;
  var retLength = ((end - start) | 0);
  var b = ((len - start) | 0);
  var copyLength = ((retLength < b) ? retLength : b);
  var ret = new $ac_C(retLength);
  original.j(start, ret, 0, copyLength);
  return ret;
});
$p.hB = (function(original, start, end) {
  if ((start > end)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), ((start + " > ") + end));
  }
  var len = original.a.length;
  var retLength = ((end - start) | 0);
  var b = ((len - start) | 0);
  var copyLength = ((retLength < b) ? retLength : b);
  var ret = new $ac_F(retLength);
  original.j(start, ret, 0, copyLength);
  return ret;
});
$p.hA = (function(original, start, end) {
  if ((start > end)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), ((start + " > ") + end));
  }
  var len = original.a.length;
  var retLength = ((end - start) | 0);
  var b = ((len - start) | 0);
  var copyLength = ((retLength < b) ? retLength : b);
  var ret = new $ac_D(retLength);
  original.j(start, ret, 0, copyLength);
  return ret;
});
$p.hF = (function(original, start, end) {
  if ((start > end)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), ((start + " > ") + end));
  }
  var len = original.a.length;
  var retLength = ((end - start) | 0);
  var b = ((len - start) | 0);
  var copyLength = ((retLength < b) ? retLength : b);
  var ret = new $ac_Z(retLength);
  original.j(start, ret, 0, copyLength);
  return ret;
});
var $d_ju_Arrays$ = new $TypeData().i($c_ju_Arrays$, "java.util.Arrays$", ({
  bI: 1
}));
var $n_ju_Arrays$;
function $m_ju_Arrays$() {
  if ((!$n_ju_Arrays$)) {
    $n_ju_Arrays$ = new $c_ju_Arrays$();
  }
  return $n_ju_Arrays$;
}
/** @constructor */
function $c_Llex1dx_Atoms(sorted, center, atomId, start, value, prefixHi, prefixLo, elemWeight, wHi, wLo, wsHi, wsLo, wqHi, wqLo) {
  this.cj = null;
  this.dF = null;
  this.ag = null;
  this.dH = null;
  this.ev = null;
  this.ew = null;
  this.dG = null;
  this.dI = null;
  this.dJ = null;
  this.dM = null;
  this.dN = null;
  this.dK = null;
  this.dL = null;
  this.eu = 0;
  this.bo = 0;
  this.aX = false;
  this.cj = sorted;
  this.dF = atomId;
  this.ag = start;
  this.dH = value;
  this.ev = prefixHi;
  this.ew = prefixLo;
  this.dG = elemWeight;
  this.dI = wHi;
  this.dJ = wLo;
  this.dM = wsHi;
  this.dN = wsLo;
  this.dK = wqHi;
  this.dL = wqLo;
  this.eu = sorted.a.length;
  this.bo = value.a.length;
  this.aX = (elemWeight !== null);
}
$p = $c_Llex1dx_Atoms.prototype = new $h_O();
$p.constructor = $c_Llex1dx_Atoms;
/** @constructor */
function $h_Llex1dx_Atoms() {
}
$h_Llex1dx_Atoms.prototype = $p;
$p.b8 = (function(l, r) {
  return ((this.dI.a[r] - this.dI.a[l]) + (this.dJ.a[r] - this.dJ.a[l]));
});
$p.gI = (function(l, r) {
  return ((this.dM.a[r] - this.dM.a[l]) + (this.dN.a[r] - this.dN.a[l]));
});
$p.j5 = (function(l, r) {
  return ((this.dK.a[r] - this.dK.a[l]) + (this.dL.a[r] - this.dL.a[l]));
});
$p.ef = (function(l, r) {
  var w = this.b8(l, r);
  if ((w === 0.0)) {
    return 0.0;
  } else {
    var s = this.gI(l, r);
    var q = this.j5(l, r);
    var v = (q - ((s * s) / w));
    return ((v > 0.0) ? v : 0.0);
  }
});
$p.an = (function(l, r) {
  if (this.aX) {
    var w = this.b8(l, r);
    return ((w === 0.0) ? 0.0 : (this.gI(l, r) / w));
  } else {
    return (((this.ev.a[r] - this.ev.a[l]) + (this.ew.a[r] - this.ew.a[l])) / ((r - l) | 0));
  }
});
$p.im = (function(l, m, r) {
  if (this.aX) {
    var w1 = this.b8(l, m);
    var w2 = this.b8(m, r);
    if (((w1 === 0.0) || (w2 === 0.0))) {
      return 0.0;
    } else {
      var diff = (this.an(l, m) - this.an(m, r));
      return ((((w1 * w2) / (w1 + w2)) * diff) * diff);
    }
  } else {
    var na = ((m - l) | 0);
    var nb = ((r - m) | 0);
    var diff$2 = (this.an(l, m) - this.an(m, r));
    return ((((na * nb) / (na + nb)) * diff$2) * diff$2);
  }
});
var $d_Llex1dx_Atoms = new $TypeData().i($c_Llex1dx_Atoms, "lex1dx.Atoms", ({
  bT: 1
}));
function $p_Llex1dx_Atoms$__valuePrefixes__I__AD__AI__T2($thiz, n, value, atomId) {
  var prefixHi = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([((1 + n) | 0)])));
  var prefixLo = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([((1 + n) | 0)])));
  var hi = 0.0;
  var lo = 0.0;
  var e = 0;
  while ((e < n)) {
    var x = value.a[atomId.a[e]];
    var t = (hi + x);
    var bv = (t - hi);
    lo = (lo + ((hi - (t - bv)) + (x - bv)));
    hi = t;
    prefixHi.a[((1 + e) | 0)] = hi;
    prefixLo.a[((1 + e) | 0)] = lo;
    e = ((1 + e) | 0);
  }
  return new $c_T2(prefixHi, prefixLo);
}
/** @constructor */
function $c_Llex1dx_Atoms$() {
}
$p = $c_Llex1dx_Atoms$.prototype = new $h_O();
$p.constructor = $c_Llex1dx_Atoms$;
/** @constructor */
function $h_Llex1dx_Atoms$() {
}
$h_Llex1dx_Atoms$.prototype = $p;
$p.g2 = (function(sorted, precision) {
  var n = sorted.a.length;
  var s = 0.0;
  var i = 0;
  while ((i < n)) {
    s = (s + sorted.a[i]);
    i = ((1 + i) | 0);
  }
  var m = (s / n);
  var c = 0.0;
  i = 0;
  while ((i < n)) {
    c = (c + (sorted.a[i] - m));
    i = ((1 + i) | 0);
  }
  var center = (m + (c / n));
  var atomId = $m_jl_reflect_Array$().f($d_I.l(), new $ac_I(new Int32Array([n])));
  var start = $m_jl_reflect_Array$().f($d_I.l(), new $ac_I(new Int32Array([((1 + n) | 0)])));
  var value = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([n])));
  var d = 0;
  i = 0;
  while ((i < n)) {
    var first = i;
    var sum = (sorted.a[i] - center);
    atomId.a[i] = d;
    i = ((1 + i) | 0);
    while (((i < n) && ((sorted.a[i] === sorted.a[(((-1) + i) | 0)]) || ((precision > 0.0) && (((sorted.a[i] - center) - (sum / ((i - first) | 0))) < precision))))) {
      sum = (sum + (sorted.a[i] - center));
      atomId.a[i] = d;
      i = ((1 + i) | 0);
    }
    start.a[d] = first;
    value.a[d] = ((precision === 0.0) ? (sorted.a[first] - center) : (sum / ((i - first) | 0)));
    d = ((1 + d) | 0);
  }
  start.a[d] = n;
  matchResult1: {
    var \u03b41$___1;
    var \u03b41$___2;
    var x1 = $p_Llex1dx_Atoms$__valuePrefixes__I__AD__AI__T2(this, n, value, atomId);
    if ((x1 !== null)) {
      var \u03b41$___1 = x1.Y;
      var \u03b41$___2 = x1.a0;
      break matchResult1;
    }
    throw new $c_s_MatchError(x1);
  }
  var prefixHi$2 = \u03b41$___1;
  var prefixLo$2 = \u03b41$___2;
  return new $c_Llex1dx_Atoms(sorted, center, atomId, $m_ju_Arrays$().dn(start, ((1 + d) | 0)), $m_ju_Arrays$().e7(value, d), prefixHi$2, prefixLo$2, null, null, null, null, null, null, null);
});
$p.f3 = (function(sorted, weights, precision) {
  var n = sorted.a.length;
  var wt = 0.0;
  var st = 0.0;
  var i = 0;
  while ((i < n)) {
    wt = (wt + weights.a[i]);
    st = (st + (weights.a[i] * sorted.a[i]));
    i = ((1 + i) | 0);
  }
  var m = (st / wt);
  var c = 0.0;
  i = 0;
  while ((i < n)) {
    c = (c + (weights.a[i] * (sorted.a[i] - m)));
    i = ((1 + i) | 0);
  }
  var center = (m + (c / wt));
  var atomId = $m_jl_reflect_Array$().f($d_I.l(), new $ac_I(new Int32Array([n])));
  var start = $m_jl_reflect_Array$().f($d_I.l(), new $ac_I(new Int32Array([((1 + n) | 0)])));
  var value = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([n])));
  var d = 0;
  i = 0;
  while ((i < n)) {
    var first = i;
    var wrun = weights.a[i];
    var srun = (weights.a[i] * (sorted.a[i] - center));
    var crun = 1;
    var sUnw = (sorted.a[i] - center);
    atomId.a[i] = d;
    i = ((1 + i) | 0);
    while (((i < n) && ((sorted.a[i] === sorted.a[(((-1) + i) | 0)]) || ((precision > 0.0) && (((wrun > 0.0) ? ((sorted.a[i] - center) - (srun / wrun)) : ((sorted.a[i] - center) - (sUnw / crun))) < precision))))) {
      wrun = (wrun + weights.a[i]);
      srun = (srun + (weights.a[i] * (sorted.a[i] - center)));
      sUnw = (sUnw + (sorted.a[i] - center));
      crun = ((1 + crun) | 0);
      atomId.a[i] = d;
      i = ((1 + i) | 0);
    }
    start.a[d] = first;
    value.a[d] = ((precision === 0.0) ? (sorted.a[first] - center) : ((wrun > 0.0) ? (srun / wrun) : (sUnw / crun)));
    d = ((1 + d) | 0);
  }
  start.a[d] = n;
  var wHi = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([((1 + n) | 0)])));
  var wLo = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([((1 + n) | 0)])));
  var wsHi = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([((1 + n) | 0)])));
  var wsLo = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([((1 + n) | 0)])));
  var wqHi = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([((1 + n) | 0)])));
  var wqLo = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([((1 + n) | 0)])));
  var e = 0;
  while ((e < n)) {
    var w = weights.a[e];
    var z = value.a[atomId.a[e]];
    this.dw(wHi, wLo, e, w);
    this.dw(wsHi, wsLo, e, (w * z));
    this.dw(wqHi, wqLo, e, ((w * z) * z));
    e = ((1 + e) | 0);
  }
  return new $c_Llex1dx_Atoms(sorted, center, atomId, $m_ju_Arrays$().dn(start, ((1 + d) | 0)), $m_ju_Arrays$().e7(value, d), null, null, weights, wHi, wLo, wsHi, wsLo, wqHi, wqLo);
});
$p.dw = (function(hi, lo, j, x) {
  var s = (hi.a[j] + x);
  var bv = (s - hi.a[j]);
  hi.a[((1 + j) | 0)] = s;
  lo.a[((1 + j) | 0)] = ((lo.a[j] + (hi.a[j] - (s - bv))) + (x - bv));
});
var $d_Llex1dx_Atoms$ = new $TypeData().i($c_Llex1dx_Atoms$, "lex1dx.Atoms$", ({
  bU: 1
}));
var $n_Llex1dx_Atoms$;
function $m_Llex1dx_Atoms$() {
  if ((!$n_Llex1dx_Atoms$)) {
    $n_Llex1dx_Atoms$ = new $c_Llex1dx_Atoms$();
  }
  return $n_Llex1dx_Atoms$;
}
function $p_Llex1dx_Collapse$__cost$1__Llex1dx_Atoms__AI__AI__I__D($thiz, a$1, prev$1, next$1, x) {
  return a$1.im(a$1.ag.a[prev$1.a[x]], a$1.ag.a[x], a$1.ag.a[next$1.a[x]]);
}
/** @constructor */
function $c_Llex1dx_Collapse$() {
  this.gM = 0;
  this.gN = 0.0;
  this.gM = 16384;
  this.gN = 0.75;
}
$p = $c_Llex1dx_Collapse$.prototype = new $h_O();
$p.constructor = $c_Llex1dx_Collapse$;
/** @constructor */
function $h_Llex1dx_Collapse$() {
}
$h_Llex1dx_Collapse$.prototype = $p;
$p.f2 = (function(a, target) {
  var d = a.bo;
  if ((target >= d)) {
    return a.ag.O();
  }
  if ((d <= 0)) {
    var prev = new $ac_I(0);
  } else {
    var array = new $ac_I(d);
    var i = 0;
    while ((i < d)) {
      array.a[i] = (((-1) + i) | 0);
      i = ((1 + i) | 0);
    }
    var prev = array;
  }
  if ((d <= 0)) {
    var next = new $ac_I(0);
  } else {
    var array$1 = new $ac_I(d);
    var i$1 = 0;
    while ((i$1 < d)) {
      array$1.a[i$1] = ((1 + i$1) | 0);
      i$1 = ((1 + i$1) | 0);
    }
    var next = array$1;
  }
  var elem = 0;
  elem = d;
  var done = false;
  while (((elem > target) && (!done))) {
    if ((((elem - target) | 0) <= 16384)) {
      var heap = new $c_Llex1dx_Collapse$MinHeapDir(d);
      var x = next.a[0];
      while ((x < d)) {
        heap.fY(x, $p_Llex1dx_Collapse$__cost$1__Llex1dx_Atoms__AI__AI__I__D(this, a, prev, next, x));
        x = next.a[x];
      }
      heap.gq();
      while (((elem > target) && (heap.ao > 0))) {
        var y = heap.gw();
        if (((prev.a[y] >= 0) && (next.a[prev.a[y]] === y))) {
          var p = prev.a[y];
          var q = next.a[y];
          next.a[p] = q;
          if ((q < d)) {
            prev.a[q] = p;
          }
          elem = (((-1) + elem) | 0);
          if (((p > 0) && heap.ea(p))) {
            heap.ek(p, $p_Llex1dx_Collapse$__cost$1__Llex1dx_Atoms__AI__AI__I__D(this, a, prev, next, p));
          }
          if (((q < d) && heap.ea(q))) {
            heap.ek(q, $p_Llex1dx_Collapse$__cost$1__Llex1dx_Atoms__AI__AI__I__D(this, a, prev, next, q));
          }
        }
      }
      done = true;
    } else {
      $m_scm_ArrayBuffer$();
      var ids = $ct_scm_ArrayBuffer__(new $c_scm_ArrayBuffer());
      $m_scm_ArrayBuffer$();
      var costs = $ct_scm_ArrayBuffer__(new $c_scm_ArrayBuffer());
      var x$1 = next.a[0];
      while ((x$1 < d)) {
        ids.aj(x$1);
        costs.aj($p_Llex1dx_Collapse$__cost$1__Llex1dx_Atoms__AI__AI__I__D(this, a, prev, next, x$1));
        x$1 = next.a[x$1];
      }
      if ($f_sc_SeqOps__isEmpty__Z(ids)) {
        done = true;
      } else {
        if ((costs.i >= 0)) {
          var destination = new $ac_D(costs.i);
          costs.ac(destination, 0, 2147483647);
          var tmp = destination;
        } else {
          var capacity = 0;
          var size = 0;
          var jsElems = null;
          capacity = 0;
          size = 0;
          jsElems = [];
          var it = costs.cz().m();
          while (it.g()) {
            var elem$3 = it.e();
            var unboxedElem = ((elem$3 === null) ? 0.0 : elem$3);
            jsElems.push(unboxedElem);
          }
          var tmp = new $ac_D(new Float64Array(jsElems));
        }
        var x$2 = (((-1) + tmp.a.length) | 0);
        var y$1 = $doubleToInt((0.75 * tmp.a.length));
        var qi = ((x$2 < y$1) ? x$2 : y$1);
        $m_ju_Arrays$().fg(tmp);
        var thr = tmp.a[qi];
        var merged = 0;
        var skip = false;
        var i$2 = 0;
        while (((i$2 < ids.i) && (elem > target))) {
          if (skip) {
            skip = false;
          } else {
            var y$2 = (ids.l(i$2) | 0);
            if ((((prev.a[y$2] >= 0) && (next.a[prev.a[y$2]] === y$2)) && ((+costs.l(i$2)) <= thr))) {
              var p$1 = prev.a[y$2];
              var qq = next.a[y$2];
              next.a[p$1] = qq;
              if ((qq < d)) {
                prev.a[qq] = p$1;
              }
              elem = (((-1) + elem) | 0);
              merged = ((1 + merged) | 0);
              skip = true;
            }
          }
          i$2 = ((1 + i$2) | 0);
        }
        if ((merged === 0)) {
          var heap$1 = new $c_Llex1dx_Collapse$MinHeapDir(d);
          var x$3 = next.a[0];
          while ((x$3 < d)) {
            heap$1.fY(x$3, $p_Llex1dx_Collapse$__cost$1__Llex1dx_Atoms__AI__AI__I__D(this, a, prev, next, x$3));
            x$3 = next.a[x$3];
          }
          heap$1.gq();
          while (((elem > target) && (heap$1.ao > 0))) {
            var y$3 = heap$1.gw();
            if (((prev.a[y$3] >= 0) && (next.a[prev.a[y$3]] === y$3))) {
              var p$2 = prev.a[y$3];
              var q$1 = next.a[y$3];
              next.a[p$2] = q$1;
              if ((q$1 < d)) {
                prev.a[q$1] = p$2;
              }
              elem = (((-1) + elem) | 0);
              if (((p$2 > 0) && heap$1.ea(p$2))) {
                heap$1.ek(p$2, $p_Llex1dx_Collapse$__cost$1__Llex1dx_Atoms__AI__AI__I__D(this, a, prev, next, p$2));
              }
              if (((q$1 < d) && heap$1.ea(q$1))) {
                heap$1.ek(q$1, $p_Llex1dx_Collapse$__cost$1__Llex1dx_Atoms__AI__AI__I__D(this, a, prev, next, q$1));
              }
            }
          }
          done = true;
        }
      }
    }
  }
  var b = $m_jl_reflect_Array$().f($d_I.l(), new $ac_I(new Int32Array([((1 + target) | 0)])));
  var j$3 = 0;
  var bin = 0;
  while (((bin < d) && (j$3 < target))) {
    b.a[j$3] = a.ag.a[bin];
    j$3 = ((1 + j$3) | 0);
    bin = next.a[bin];
  }
  b.a[target] = a.eu;
  return b;
});
var $d_Llex1dx_Collapse$ = new $TypeData().i($c_Llex1dx_Collapse$, "lex1dx.Collapse$", ({
  bV: 1
}));
var $n_Llex1dx_Collapse$;
function $m_Llex1dx_Collapse$() {
  if ((!$n_Llex1dx_Collapse$)) {
    $n_Llex1dx_Collapse$ = new $c_Llex1dx_Collapse$();
  }
  return $n_Llex1dx_Collapse$;
}
function $p_Llex1dx_Collapse$MinHeapDir__put__I__D__I__V($thiz, id, k, i) {
  $thiz.aE.a[i] = id;
  $thiz.ax.a[i] = k;
  $thiz.ck.a[id] = i;
}
function $p_Llex1dx_Collapse$MinHeapDir__less__D__I__D__I__Z($thiz, ka, a, kb, b) {
  return ((ka < kb) || ((ka === kb) && (a < b)));
}
function $p_Llex1dx_Collapse$MinHeapDir__up__I__V($thiz, i0) {
  var i = i0;
  var id = $thiz.aE.a[i];
  var k = $thiz.ax.a[i];
  while (((i > 0) && $p_Llex1dx_Collapse$MinHeapDir__less__D__I__D__I__Z($thiz, k, id, $thiz.ax.a[(((((-1) + i) | 0) / 2) | 0)], $thiz.aE.a[(((((-1) + i) | 0) / 2) | 0)]))) {
    var p = (((((-1) + i) | 0) / 2) | 0);
    $p_Llex1dx_Collapse$MinHeapDir__put__I__D__I__V($thiz, $thiz.aE.a[p], $thiz.ax.a[p], i);
    i = p;
  }
  $p_Llex1dx_Collapse$MinHeapDir__put__I__D__I__V($thiz, id, k, i);
}
function $p_Llex1dx_Collapse$MinHeapDir__down__I__V($thiz, i0) {
  var i = i0;
  var id = $thiz.aE.a[i];
  var k = $thiz.ax.a[i];
  var cont = true;
  while (cont) {
    var l = ((1 + (i << 1)) | 0);
    var c = (((((1 + l) | 0) < $thiz.ao) && $p_Llex1dx_Collapse$MinHeapDir__less__D__I__D__I__Z($thiz, $thiz.ax.a[((1 + l) | 0)], $thiz.aE.a[((1 + l) | 0)], $thiz.ax.a[l], $thiz.aE.a[l])) ? ((1 + l) | 0) : l);
    if (((c < $thiz.ao) && $p_Llex1dx_Collapse$MinHeapDir__less__D__I__D__I__Z($thiz, $thiz.ax.a[c], $thiz.aE.a[c], k, id))) {
      $p_Llex1dx_Collapse$MinHeapDir__put__I__D__I__V($thiz, $thiz.aE.a[c], $thiz.ax.a[c], i);
      i = c;
    } else {
      cont = false;
    }
  }
  $p_Llex1dx_Collapse$MinHeapDir__put__I__D__I__V($thiz, id, k, i);
}
/** @constructor */
function $c_Llex1dx_Collapse$MinHeapDir(capacity) {
  this.ax = null;
  this.aE = null;
  this.ck = null;
  this.ao = 0;
  this.ax = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([capacity])));
  this.aE = $m_jl_reflect_Array$().f($d_I.l(), new $ac_I(new Int32Array([capacity])));
  if ((capacity <= 0)) {
    var $x_1 = new $ac_I(0);
  } else {
    var array = new $ac_I(capacity);
    var i = 0;
    while ((i < capacity)) {
      array.a[i] = (-1);
      i = ((1 + i) | 0);
    }
    var $x_1 = array;
  }
  this.ck = $x_1;
  this.ao = 0;
}
$p = $c_Llex1dx_Collapse$MinHeapDir.prototype = new $h_O();
$p.constructor = $c_Llex1dx_Collapse$MinHeapDir;
/** @constructor */
function $h_Llex1dx_Collapse$MinHeapDir() {
}
$h_Llex1dx_Collapse$MinHeapDir.prototype = $p;
$p.ea = (function(id) {
  return (((id >= 0) && (id < this.ck.a.length)) && (this.ck.a[id] >= 0));
});
$p.fY = (function(id, k) {
  $p_Llex1dx_Collapse$MinHeapDir__put__I__D__I__V(this, id, k, this.ao);
  this.ao = ((1 + this.ao) | 0);
});
$p.gq = (function() {
  var i = (((-1) + ((this.ao / 2) | 0)) | 0);
  while ((i >= 0)) {
    $p_Llex1dx_Collapse$MinHeapDir__down__I__V(this, i);
    i = (((-1) + i) | 0);
  }
});
$p.gw = (function() {
  var top = this.aE.a[0];
  this.ao = (((-1) + this.ao) | 0);
  if ((this.ao > 0)) {
    $p_Llex1dx_Collapse$MinHeapDir__put__I__D__I__V(this, this.aE.a[this.ao], this.ax.a[this.ao], 0);
    $p_Llex1dx_Collapse$MinHeapDir__down__I__V(this, 0);
  }
  this.ck.a[top] = (-1);
  return top;
});
$p.ek = (function(id, k) {
  var i = this.ck.a[id];
  var old = this.ax.a[i];
  this.ax.a[i] = k;
  if ((k < old)) {
    $p_Llex1dx_Collapse$MinHeapDir__up__I__V(this, i);
  } else if ((k > old)) {
    $p_Llex1dx_Collapse$MinHeapDir__down__I__V(this, i);
  }
});
var $d_Llex1dx_Collapse$MinHeapDir = new $TypeData().i($c_Llex1dx_Collapse$MinHeapDir, "lex1dx.Collapse$MinHeapDir", ({
  bW: 1
}));
function $p_Llex1dx_Exact$__backtrack__AI__AAI__I__I__AI($thiz, start, from, d, k) {
  var bounds = $m_jl_reflect_Array$().f($d_I.l(), new $ac_I(new Int32Array([((1 + k) | 0)])));
  bounds.a[k] = start.a[d];
  var elem = 0;
  elem = d;
  var isEmpty = (k > 2);
  var isEmpty$1 = (k < 2);
  if ((!isEmpty$1)) {
    var i = k;
    while (true) {
      var x0 = i;
      elem = from.a[(((-2) + x0) | 0)].a[elem];
      bounds.a[(((-1) + x0) | 0)] = start.a[elem];
      if ((i === 2)) {
        break;
      }
      i = (((-1) + i) | 0);
    }
  }
  return bounds;
}
function $p_Llex1dx_Exact$__cost$1__AI__AD__AD__AD__AD__I__I__D($thiz, start$1, sHi$1, sLo$1, qHi$1, qLo$1, i, j) {
  var n = ((start$1.a[j] - start$1.a[i]) | 0);
  var s = ((sHi$1.a[j] - sHi$1.a[i]) + (sLo$1.a[j] - sLo$1.a[i]));
  var q = ((qHi$1.a[j] - qHi$1.a[i]) + (qLo$1.a[j] - qLo$1.a[i]));
  var y = (q - ((s * s) / n));
  return (+Math.max(0.0, y));
}
function $p_Llex1dx_Exact$__fill$1__sr_ObjectRef__sr_ObjectRef__AAI__AI__AD__AD__AD__AD__I__I__I__I__I__V($thiz, prev$1, cur$1, from$1, start$2, sHi$2, sLo$2, qHi$2, qLo$2, b, lo, hi, optLo, optHi) {
  var optLo$tailLocal1 = optLo;
  var lo$tailLocal1 = lo;
  while (true) {
    if ((lo$tailLocal1 <= hi)) {
      var mid = ((((lo$tailLocal1 + hi) | 0) >>> 1) | 0);
      var best = Infinity;
      var y = (((-1) + mid) | 0);
      var last = ((optHi < y) ? optHi : y);
      var arg = last;
      var i = last;
      while ((i >= optLo$tailLocal1)) {
        var c = (prev$1.R.a[i] + $p_Llex1dx_Exact$__cost$1__AI__AD__AD__AD__AD__I__I__D($thiz, start$2, sHi$2, sLo$2, qHi$2, qLo$2, i, mid));
        if ((c < best)) {
          best = c;
          arg = i;
        }
        i = (((-1) + i) | 0);
      }
      cur$1.R.a[mid] = best;
      from$1.a[b].a[mid] = arg;
      $p_Llex1dx_Exact$__fill$1__sr_ObjectRef__sr_ObjectRef__AAI__AI__AD__AD__AD__AD__I__I__I__I__I__V($thiz, prev$1, cur$1, from$1, start$2, sHi$2, sLo$2, qHi$2, qLo$2, b, lo$tailLocal1, (((-1) + mid) | 0), optLo$tailLocal1, arg);
      var lo$tailLocal1$tmp1 = ((1 + mid) | 0);
      var optLo$tailLocal1$tmp1 = arg;
      lo$tailLocal1 = lo$tailLocal1$tmp1;
      optLo$tailLocal1 = optLo$tailLocal1$tmp1;
    } else {
      return (void 0);
    }
  }
}
function $p_Llex1dx_Exact$__cost$2__AD__AD__AD__AD__AD__AD__I__I__D($thiz, wh$1, wl$1, sh$1, sl$1, qh$1, ql$1, i, j) {
  var w = ((wh$1.a[j] - wh$1.a[i]) + (wl$1.a[j] - wl$1.a[i]));
  if ((w === 0.0)) {
    return 0.0;
  } else {
    var s = ((sh$1.a[j] - sh$1.a[i]) + (sl$1.a[j] - sl$1.a[i]));
    var q = ((qh$1.a[j] - qh$1.a[i]) + (ql$1.a[j] - ql$1.a[i]));
    var v = (q - ((s * s) / w));
    return ((v > 0.0) ? v : 0.0);
  }
}
function $p_Llex1dx_Exact$__fill$2__AD__AD__AD__AD__AD__AD__AD__AD__AI__I__I__I__I__V($thiz, wh$5, wl$5, sh$5, sl$5, qh$5, ql$5, pv, cu, fr, lo, hi, optLo, optHi) {
  var optLo$tailLocal2 = optLo;
  var lo$tailLocal2 = lo;
  while (true) {
    if ((lo$tailLocal2 <= hi)) {
      var mid = ((((lo$tailLocal2 + hi) | 0) >>> 1) | 0);
      var best = Infinity;
      var y = (((-1) + mid) | 0);
      var last = ((optHi < y) ? optHi : y);
      var arg = last;
      var i = last;
      while ((i >= optLo$tailLocal2)) {
        var c = (pv.a[i] + $p_Llex1dx_Exact$__cost$2__AD__AD__AD__AD__AD__AD__I__I__D($thiz, wh$5, wl$5, sh$5, sl$5, qh$5, ql$5, i, mid));
        if ((c < best)) {
          best = c;
          arg = i;
        }
        i = (((-1) + i) | 0);
      }
      cu.a[mid] = best;
      fr.a[mid] = arg;
      $p_Llex1dx_Exact$__fill$2__AD__AD__AD__AD__AD__AD__AD__AD__AI__I__I__I__I__V($thiz, wh$5, wl$5, sh$5, sl$5, qh$5, ql$5, pv, cu, fr, lo$tailLocal2, (((-1) + mid) | 0), optLo$tailLocal2, arg);
      var lo$tailLocal2$tmp1 = ((1 + mid) | 0);
      var optLo$tailLocal2$tmp1 = arg;
      lo$tailLocal2 = lo$tailLocal2$tmp1;
      optLo$tailLocal2 = optLo$tailLocal2$tmp1;
    } else {
      return (void 0);
    }
  }
}
/** @constructor */
function $c_Llex1dx_Exact$() {
}
$p = $c_Llex1dx_Exact$.prototype = new $h_O();
$p.constructor = $c_Llex1dx_Exact$;
/** @constructor */
function $h_Llex1dx_Exact$() {
}
$h_Llex1dx_Exact$.prototype = $p;
$p.f2 = (function(a, k) {
  return (a.aX ? this.gJ(a, a.ag, k) : this.g3(a.ag, a.dH, k));
});
$p.g3 = (function(start, value, k) {
  var d = value.a.length;
  var sHi = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([((1 + d) | 0)])));
  var sLo = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([((1 + d) | 0)])));
  var qHi = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([((1 + d) | 0)])));
  var qLo = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([((1 + d) | 0)])));
  var j = 0;
  while ((j < d)) {
    var c = ((start.a[((1 + j) | 0)] - start.a[j]) | 0);
    var v = value.a[j];
    $m_Llex1dx_Atoms$().dw(sHi, sLo, j, (c * v));
    $m_Llex1dx_Atoms$().dw(qHi, qLo, j, ((c * v) * v));
    j = ((1 + j) | 0);
  }
  var n = ((1 + d) | 0);
  if ((n <= 0)) {
    var $x_1 = new $ac_D(0);
  } else {
    var array = new $ac_D(n);
    var i = 0;
    while ((i < n)) {
      var $x_2 = i;
      var x0 = i;
      array.a[$x_2] = ((x0 === 0) ? 0.0 : $p_Llex1dx_Exact$__cost$1__AI__AD__AD__AD__AD__I__I__D(this, start, sHi, sLo, qHi, qLo, 0, x0));
      i = ((1 + i) | 0);
    }
    var $x_1 = array;
  }
  var prev = new $c_sr_ObjectRef($x_1);
  var cur = new $c_sr_ObjectRef($m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([((1 + d) | 0)]))));
  var from = $m_jl_reflect_Array$().f($d_I.l(), new $ac_I(new Int32Array([((1 + k) | 0), ((1 + d) | 0)])));
  var isEmpty = (k < 2);
  if ((!isEmpty)) {
    var i$1 = 2;
    while (true) {
      var x0$1 = i$1;
      $p_Llex1dx_Exact$__fill$1__sr_ObjectRef__sr_ObjectRef__AAI__AI__AD__AD__AD__AD__I__I__I__I__I__V(this, prev, cur, from, start, sHi, sLo, qHi, qLo, x0$1, x0$1, d, (((-1) + x0$1) | 0), (((-1) + d) | 0));
      var t = prev.R;
      prev.R = cur.R;
      cur.R = t;
      if ((i$1 === k)) {
        break;
      }
      i$1 = ((1 + i$1) | 0);
    }
  }
  return $p_Llex1dx_Exact$__backtrack__AI__AAI__I__I__AI(this, start, $m_sc_ArrayOps$().hO(from, 2), d, k);
});
$p.gJ = (function(a, start, k) {
  var d = (((-1) + start.a.length) | 0);
  var wh = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([((1 + d) | 0)])));
  var wl = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([((1 + d) | 0)])));
  var sh = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([((1 + d) | 0)])));
  var sl = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([((1 + d) | 0)])));
  var qh = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([((1 + d) | 0)])));
  var ql = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([((1 + d) | 0)])));
  var g = 0;
  while ((g <= d)) {
    var e = start.a[g];
    wh.a[g] = a.dI.a[e];
    wl.a[g] = a.dJ.a[e];
    sh.a[g] = a.dM.a[e];
    sl.a[g] = a.dN.a[e];
    qh.a[g] = a.dK.a[e];
    ql.a[g] = a.dL.a[e];
    g = ((1 + g) | 0);
  }
  var n = ((1 + d) | 0);
  if ((n <= 0)) {
    var elem = new $ac_D(0);
  } else {
    var array = new $ac_D(n);
    var i = 0;
    while ((i < n)) {
      var $x_1 = i;
      var x0 = i;
      array.a[$x_1] = ((x0 === 0) ? 0.0 : $p_Llex1dx_Exact$__cost$2__AD__AD__AD__AD__AD__AD__I__I__D(this, wh, wl, sh, sl, qh, ql, 0, x0));
      i = ((1 + i) | 0);
    }
    var elem = array;
  }
  var elem$1 = null;
  elem$1 = elem;
  var elem$2 = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([((1 + d) | 0)])));
  var elem$3 = null;
  elem$3 = elem$2;
  var $x_2 = $m_jl_reflect_Array$();
  var x = (((-1) + k) | 0);
  var from = $x_2.f($d_I.l(), new $ac_I(new Int32Array([((x > 0) ? x : 0), ((1 + d) | 0)])));
  var isEmpty = (k < 2);
  if ((!isEmpty)) {
    var i$1 = 2;
    while (true) {
      var x0$1 = i$1;
      $p_Llex1dx_Exact$__fill$2__AD__AD__AD__AD__AD__AD__AD__AD__AI__I__I__I__I__V(this, wh, wl, sh, sl, qh, ql, elem$1, elem$3, from.a[(((-2) + x0$1) | 0)], x0$1, d, (((-1) + x0$1) | 0), (((-1) + d) | 0));
      var t = elem$1;
      elem$1 = elem$3;
      elem$3 = t;
      if ((i$1 === k)) {
        break;
      }
      i$1 = ((1 + i$1) | 0);
    }
  }
  return $p_Llex1dx_Exact$__backtrack__AI__AAI__I__I__AI(this, start, from, d, k);
});
var $d_Llex1dx_Exact$ = new $TypeData().i($c_Llex1dx_Exact$, "lex1dx.Exact$", ({
  bX: 1
}));
var $n_Llex1dx_Exact$;
function $m_Llex1dx_Exact$() {
  if ((!$n_Llex1dx_Exact$)) {
    $n_Llex1dx_Exact$ = new $c_Llex1dx_Exact$();
  }
  return $n_Llex1dx_Exact$;
}
function $p_Llex1dx_Lex$__clusterImpl__AD__I__AD__Llex1dx_Options__Llex1dx_Result($thiz, xs, k, weights, options) {
  if ((xs.a.length === 0)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), "input is empty");
  }
  if ((k < 1)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), ("k must be at least 1, got " + k));
  }
  if ((!((options.ba > 0.0) && (options.ba < 1.0)))) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), ("tolerance must be in (0, 1), got " + options.ba));
  }
  if (((options.aY !== 0) && (options.aY < 1))) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), ("M must be at least 1, got " + options.aY));
  }
  var i = 0;
  while ((i < xs.a.length)) {
    var v = xs.a[i];
    if ((v !== v)) {
      throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), (("input value at index " + i) + " is NaN; only finite values are allowed"));
    }
    if (((v === Infinity) || (v === (-Infinity)))) {
      var sp = ((v > 0.0) ? "Infinity" : "-Infinity");
      throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), (((("input value at index " + i) + " is ") + sp) + "; only finite values are allowed"));
    }
    i = ((1 + i) | 0);
  }
  var weighted = (weights !== null);
  if (weighted) {
    $p_Llex1dx_Lex$__checkWeights__AD__I__V($thiz, weights, xs.a.length);
  }
  var f = ((_$1) => ((+_$1) + 0.0));
  var len = xs.a.length;
  var ys = new $ac_D(len);
  if ((len > 0)) {
    var i$1 = 0;
    if ((xs instanceof $ac_O)) {
      while ((i$1 < len)) {
        var $x_1 = i$1;
        var x0 = xs.a[i$1];
        ys.a[$x_1] = (+f(x0));
        i$1 = ((1 + i$1) | 0);
      }
    } else if ((xs instanceof $ac_I)) {
      while ((i$1 < len)) {
        var $x_2 = i$1;
        var x0$1 = xs.a[i$1];
        ys.a[$x_2] = (+f(x0$1));
        i$1 = ((1 + i$1) | 0);
      }
    } else if ((xs !== null)) {
      while ((i$1 < len)) {
        var $x_3 = i$1;
        var x0$2 = xs.a[i$1];
        ys.a[$x_3] = (+f(x0$2));
        i$1 = ((1 + i$1) | 0);
      }
    } else if ((xs instanceof $ac_J)) {
      while ((i$1 < len)) {
        var $x_4 = i$1;
        var t = xs.a[i$1];
        var lo = t.c;
        var hi = t.d;
        ys.a[$x_4] = (+f(new $c_RTLong(lo, hi)));
        i$1 = ((1 + i$1) | 0);
      }
    } else if ((xs instanceof $ac_F)) {
      while ((i$1 < len)) {
        var $x_5 = i$1;
        var x0$3 = xs.a[i$1];
        ys.a[$x_5] = (+f(x0$3));
        i$1 = ((1 + i$1) | 0);
      }
    } else if ((xs instanceof $ac_C)) {
      while ((i$1 < len)) {
        var $x_6 = i$1;
        var x0$4 = xs.a[i$1];
        ys.a[$x_6] = (+f($bC(x0$4)));
        i$1 = ((1 + i$1) | 0);
      }
    } else if ((xs instanceof $ac_B)) {
      while ((i$1 < len)) {
        var $x_7 = i$1;
        var x0$5 = xs.a[i$1];
        ys.a[$x_7] = (+f(x0$5));
        i$1 = ((1 + i$1) | 0);
      }
    } else if ((xs instanceof $ac_S)) {
      while ((i$1 < len)) {
        var $x_8 = i$1;
        var x0$6 = xs.a[i$1];
        ys.a[$x_8] = (+f(x0$6));
        i$1 = ((1 + i$1) | 0);
      }
    } else if ((xs instanceof $ac_Z)) {
      while ((i$1 < len)) {
        var $x_9 = i$1;
        var x0$7 = xs.a[i$1];
        ys.a[$x_9] = (+f(x0$7));
        i$1 = ((1 + i$1) | 0);
      }
    } else {
      throw new $c_s_MatchError(xs);
    }
  }
  var wts = (weighted ? weights.O() : null);
  if (weighted) {
    var didSort = $p_Llex1dx_Lex$__sortPairs__AD__AD__Z($thiz, ys, wts);
  } else {
    var already = $p_Llex1dx_Lex$__isNonDecreasing__AD__Z($thiz, ys);
    if ((!already)) {
      $m_ju_Arrays$().fg(ys);
    }
    var didSort = (!already);
  }
  var D = $p_Llex1dx_Lex$__countDistinct__AD__I($thiz, ys);
  var usedSig = $p_Llex1dx_Lex$__resolveSig__Llex1dx_Options__I($thiz, options);
  var mapGroups = false;
  var elemStart = null;
  if ((usedSig > 0)) {
    var sig = usedSig;
    var g = $m_Llex1dx_SigGroup$().gp(ys, sig);
    if (weighted) {
      $p_Llex1dx_Lex$__applyUserWeights__Llex1dx_SigGroup$Groups__AD__AD__V($thiz, g, ys, wts);
    }
    while ((((g.aP.a.length < k) && (g.aP.a.length < D)) && (sig < 15))) {
      sig = ((1 + sig) | 0);
      g = $m_Llex1dx_SigGroup$().gp(ys, sig);
      if (weighted) {
        $p_Llex1dx_Lex$__applyUserWeights__Llex1dx_SigGroup$Groups__AD__AD__V($thiz, g, ys, wts);
      }
    }
    if (((g.aP.a.length < k) && (g.aP.a.length < D))) {
      usedSig = 0;
      var atoms = (weighted ? $m_Llex1dx_Atoms$().f3(ys, wts, 0.0) : $m_Llex1dx_Atoms$().g2(ys, 0.0));
    } else {
      usedSig = sig;
      mapGroups = true;
      elemStart = g.bq;
      $p_Llex1dx_Lex$__sortPairs__AD__AD__Z($thiz, g.bO, g.aP);
      var atoms = $m_Llex1dx_Atoms$().f3(g.bO, g.aP, 0.0);
    }
  } else {
    var atoms = (weighted ? $m_Llex1dx_Atoms$().f3(ys, wts, 0.0) : $m_Llex1dx_Atoms$().g2(ys, 0.0));
  }
  var Dprime = atoms.bo;
  var kk = k;
  if ((kk > atoms.bo)) {
    kk = atoms.bo;
  }
  var x = options.bp;
  var x$2 = $s_Llex1dx_Mode$__Exact__Llex1dx_Mode();
  if ((x === x$2)) {
    var groups = atoms.ag.O();
  } else {
    var Mreq = ((options.aY === 0) ? $m_Llex1dx_Options$().hH(k) : options.aY);
    var x$1 = kk;
    var y = atoms.bo;
    var y$1 = ((Mreq < y) ? Mreq : y);
    var m = ((x$1 > y$1) ? x$1 : y$1);
    var groups = ((m >= atoms.bo) ? atoms.ag.O() : $m_Llex1dx_Collapse$().f2(atoms, m));
  }
  var x$3 = options.bN;
  var x$4 = $s_Llex1dx_Solver$__Ckmeans__Llex1dx_Solver();
  if ((x$3 === x$4)) {
    var requested = "ckmeans";
  } else {
    var requested = "wilber";
  }
  var solverUsed = requested;
  if ((kk <= 1)) {
    solverUsed = requested;
    var b0 = new $ac_I(new Int32Array([0, atoms.eu]));
  } else if ((kk >= (((-1) + groups.a.length) | 0))) {
    solverUsed = requested;
    var b0 = groups;
  } else {
    var x$5 = options.bN;
    var x$6 = $s_Llex1dx_Solver$__Ckmeans__Llex1dx_Solver();
    if ((x$5 === x$6)) {
      solverUsed = "ckmeans";
      var b0 = $p_Llex1dx_Lex$__ckmeansOnGroups__Llex1dx_Atoms__AI__I__AI($thiz, atoms, groups, kk);
    } else {
      matchResult9: {
        var b0;
        var x11 = $p_Llex1dx_Lex$__wilberOnGroupsOrFallback__Llex1dx_Atoms__AI__I__T2($thiz, atoms, groups, kk);
        if ((x11 !== null)) {
          var x14 = x11.Y;
          var x15 = (!(!x11.a0));
          if ((x15 === true)) {
            solverUsed = "ckmeans";
            var b0 = x14;
            break matchResult9;
          }
          if ((x15 === false)) {
            solverUsed = "wilber";
            var b0 = x14;
            break matchResult9;
          }
        }
        throw new $c_s_MatchError(x11);
      }
    }
  }
  var boundsWork = b0.O();
  var x$7 = options.bp;
  var x$8 = $s_Llex1dx_Mode$__Exact__Llex1dx_Mode();
  if (((x$7 === x$8) && (usedSig === 0))) {
    var \u03b42$___1 = 0;
    var \u03b42$___2 = 0;
  } else {
    var refine = new $c_Llex1dx_Refine(atoms, boundsWork, options.ba, $m_Llex1dx_Refine$().h9());
    refine.iI();
    var \u03b42$___1 = refine.dP;
    var \u03b42$___2 = refine.dO;
  }
  var refineSweeps = (\u03b42$___1 | 0);
  var refineMoves = (\u03b42$___2 | 0);
  var raw = (mapGroups ? $p_Llex1dx_Lex$__mapRaw__AI__AI__Z__AI($thiz, boundsWork, elemStart, true) : boundsWork);
  return (weighted ? $p_Llex1dx_Lex$__summarizeWeighted__AD__AD__AI__I__I__I__I__I__Z__T__Llex1dx_Result($thiz, ys, wts, raw, D, Dprime, usedSig, refineSweeps, refineMoves, (!didSort), solverUsed) : $p_Llex1dx_Lex$__summarize__AD__AI__I__I__I__I__I__Z__T__Llex1dx_Result($thiz, ys, raw, D, Dprime, usedSig, refineSweeps, refineMoves, (!didSort), solverUsed));
}
function $p_Llex1dx_Lex$__resolveSig__Llex1dx_Options__I($thiz, options) {
  if ((options.aZ === (-1))) {
    var x = options.bp;
    var x$2 = $s_Llex1dx_Mode$__Sig5__Llex1dx_Mode();
    if ((x === x$2)) {
      return 5;
    } else {
      return 0;
    }
  } else if (((options.aZ < 0) || (options.aZ > 9))) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), (("sig must be an integer in 0..9, got " + options.aZ) + ". Use sig=0 for full precision"));
  } else {
    return options.aZ;
  }
}
function $p_Llex1dx_Lex$__checkWeights__AD__I__V($thiz, weights, n) {
  if ((weights.a.length !== n)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), ((("weights size must match the input length, got " + weights.a.length) + " and ") + n));
  }
  var W = 0.0;
  var i = 0;
  while ((i < n)) {
    var w = weights.a[i];
    if ((((w !== w) || ((w === Infinity) || (w === (-Infinity)))) || (w < 0.0))) {
      var shown = ((w !== w) ? "NaN" : (((w === Infinity) || (w === (-Infinity))) ? ((w > 0.0) ? "Infinity" : "-Infinity") : ("" + w)));
      throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), (((("weight at index " + i) + " is ") + shown) + "; weights must be finite and >= 0"));
    }
    W = (W + w);
    i = ((1 + i) | 0);
  }
  if ((!(W > 0.0))) {
    var $x_2 = true;
  } else {
    var x = W;
    var $x_2 = (x !== x);
  }
  if ($x_2) {
    var $x_1 = true;
  } else {
    var x$1 = W;
    var $x_1 = ((x$1 === Infinity) || (x$1 === (-Infinity)));
  }
  if ($x_1) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), ("weights must sum to a positive finite total, got " + W));
  }
}
function $p_Llex1dx_Lex$__sortPairs__AD__AD__Z($thiz, x, w) {
  var n = x.a.length;
  var i = 0;
  while ((i < n)) {
    x.a[i] = (x.a[i] + 0.0);
    i = ((1 + i) | 0);
  }
  var sorted = true;
  i = 1;
  while (((i < n) && sorted)) {
    if ($p_Llex1dx_Lex$__less$1__D__D__D__D__Z($thiz, x.a[i], w.a[i], x.a[(((-1) + i) | 0)], w.a[(((-1) + i) | 0)])) {
      sorted = false;
    }
    i = ((1 + i) | 0);
  }
  if ((!sorted)) {
    if ((n <= 0)) {
      var z = new ($d_T2.r().C)(0);
    } else {
      var array = new ($d_T2.r().C)(n);
      var i$1 = 0;
      while ((i$1 < n)) {
        var $x_1 = i$1;
        var x0 = i$1;
        array.a[$x_1] = new $c_T2(x.a[x0], w.a[x0]);
        i$1 = ((1 + i$1) | 0);
      }
      var z = array;
    }
    $m_ju_Arrays$().fh(z, new $c_Llex1dx_Lex$$anon$3());
    i = 0;
    while ((i < n)) {
      x.a[i] = (+z.a[i].Y);
      w.a[i] = (+z.a[i].a0);
      i = ((1 + i) | 0);
    }
    return true;
  } else {
    return false;
  }
}
function $p_Llex1dx_Lex$__applyUserWeights__Llex1dx_SigGroup$Groups__AD__AD__V($thiz, g, sorted, wts) {
  var G = (((-1) + g.bq.a.length) | 0);
  var i = 0;
  while ((i < G)) {
    var lo = g.bq.a[i];
    var hi = g.bq.a[((1 + i) | 0)];
    var W = 0.0;
    var S = 0.0;
    var e = lo;
    while ((e < hi)) {
      W = (W + wts.a[e]);
      S = (S + (wts.a[e] * sorted.a[e]));
      e = ((1 + e) | 0);
    }
    g.aP.a[i] = W;
    if ((W > 0.0)) {
      g.bO.a[i] = (S / W);
    }
    i = ((1 + i) | 0);
  }
}
function $p_Llex1dx_Lex$__validGroupBounds__AI__I__I__Z($thiz, gb, kk, G) {
  if ((gb.a.length === ((1 + kk) | 0))) {
    var ok = ((gb.a[0] >= 0) && (gb.a[kk] <= G));
    var i = 0;
    while ((ok && (i < kk))) {
      if ((gb.a[i] >= gb.a[((1 + i) | 0)])) {
        ok = false;
      }
      if (((gb.a[i] < 0) || (gb.a[i] > G))) {
        ok = false;
      }
      i = ((1 + i) | 0);
    }
    return ((ok && (gb.a[kk] >= 0)) && (gb.a[kk] <= G));
  } else {
    return false;
  }
}
function $p_Llex1dx_Lex$__ckmeansTableBytes__I__I__Z__J($thiz, k, G, unweighted) {
  if (unweighted) {
    if (((k < 0) || (G < 0))) {
      return $L0;
    } else {
      var hi = (k >> 31);
      var lo = ((1 + k) | 0);
      var hi$1 = ((lo === 0) ? ((1 + hi) | 0) : hi);
      var hi$2 = (G >> 31);
      var lo$1 = ((1 + G) | 0);
      var hi$3 = ((lo$1 === 0) ? ((1 + hi$2) | 0) : hi$2);
      if ((!((lo$1 === 0) && (hi$3 === 0)))) {
        var this$5 = $m_RTLong$();
        var lo$2 = this$5.e8((-1), 2147483647, lo$1, hi$3);
        var hi$4 = this$5.C;
        var $x_1 = ((hi$1 === hi$4) ? (((-2147483648) ^ lo) > ((-2147483648) ^ lo$2)) : (hi$1 > hi$4));
      } else {
        var $x_1 = false;
      }
      if ($x_1) {
        return new $c_RTLong((-1), 2147483647);
      } else {
        var a0 = (65535 & lo);
        var a1 = ((lo >>> 16) | 0);
        var b0 = (65535 & lo$1);
        var b1 = ((lo$1 >>> 16) | 0);
        var a0b0 = Math.imul(a0, b0);
        var a1b0 = Math.imul(a1, b0);
        var a0b1 = Math.imul(a0, b1);
        var lo$3 = ((a0b0 + (((a1b0 + a0b1) | 0) << 16)) | 0);
        var c1part = ((((a0b0 >>> 16) | 0) + a0b1) | 0);
        var hi$5 = ((((((((Math.imul(lo, hi$3) + Math.imul(hi$1, lo$1)) | 0) + Math.imul(a1, b1)) | 0) + ((c1part >>> 16) | 0)) | 0) + (((((65535 & c1part) + a1b0) | 0) >>> 16) | 0)) | 0);
        return ((hi$5 > 536870911) ? new $c_RTLong((-1), 2147483647) : new $c_RTLong((lo$3 << 2), (((lo$3 >>> 30) | 0) | (hi$5 << 2))));
      }
    }
  } else if (((k <= 1) || (G < 0))) {
    return $L0;
  } else {
    var hi$7 = (k >> 31);
    var lo$5 = (((-1) + k) | 0);
    var hi$8 = ((lo$5 !== (-1)) ? hi$7 : (((-1) + hi$7) | 0));
    var hi$9 = (G >> 31);
    var lo$6 = ((1 + G) | 0);
    var hi$10 = ((lo$6 === 0) ? ((1 + hi$9) | 0) : hi$9);
    if ((!((lo$6 === 0) && (hi$10 === 0)))) {
      var this$10 = $m_RTLong$();
      var lo$7 = this$10.e8((-1), 2147483647, lo$6, hi$10);
      var hi$11 = this$10.C;
      var $x_2 = ((hi$8 === hi$11) ? (((-2147483648) ^ lo$5) > ((-2147483648) ^ lo$7)) : (hi$8 > hi$11));
    } else {
      var $x_2 = false;
    }
    if ($x_2) {
      return new $c_RTLong((-1), 2147483647);
    } else {
      var a0$1 = (65535 & lo$5);
      var a1$1 = ((lo$5 >>> 16) | 0);
      var b0$1 = (65535 & lo$6);
      var b1$1 = ((lo$6 >>> 16) | 0);
      var a0b0$1 = Math.imul(a0$1, b0$1);
      var a1b0$1 = Math.imul(a1$1, b0$1);
      var a0b1$1 = Math.imul(a0$1, b1$1);
      var lo$8 = ((a0b0$1 + (((a1b0$1 + a0b1$1) | 0) << 16)) | 0);
      var c1part$1 = ((((a0b0$1 >>> 16) | 0) + a0b1$1) | 0);
      var hi$12 = ((((((((Math.imul(lo$5, hi$10) + Math.imul(hi$8, lo$6)) | 0) + Math.imul(a1$1, b1$1)) | 0) + ((c1part$1 >>> 16) | 0)) | 0) + (((((65535 & c1part$1) + a1b0$1) | 0) >>> 16) | 0)) | 0);
      return ((hi$12 > 536870911) ? new $c_RTLong((-1), 2147483647) : new $c_RTLong((lo$8 << 2), (((lo$8 >>> 30) | 0) | (hi$12 << 2))));
    }
  }
}
function $p_Llex1dx_Lex$__checkCkmeansFallbackBudgetImpl__I__I__Z__V($thiz, k, G, unweighted) {
  var t = $p_Llex1dx_Lex$__ckmeansTableBytes__I__I__Z__J($thiz, k, G, unweighted);
  var lo = t.c;
  var hi = t.d;
  if (((hi === 0) ? (((-2147483648) ^ lo) > 0) : (hi > 0))) {
    throw $ct_jl_RuntimeException__T__(new $c_jl_RuntimeException(), (((((("Wilber interpolation search failed; the Ckmeans fallback would allocate a (k-1)x(G+1) back-pointer table of " + ($m_RTLong$().cx(lo, hi) / 1.073741824E9)) + " GiB, which exceeds the 2 GiB cap. Use mode=\"tuned\", or solver=\"ckmeans\" with a smaller k. (k=") + k) + ", G=") + G) + ")"));
  }
}
function $p_Llex1dx_Lex$__wilberOnGroupsOrFallback__Llex1dx_Atoms__AI__I__T2($thiz, a, groups, kk) {
  var G = (((-1) + groups.a.length) | 0);
  try {
    var agg = $p_Llex1dx_Lex$__aggAtoms__Llex1dx_Atoms__AI__T3($thiz, a, groups);
    var gb = $m_Llex1dx_Wilber$().hp(agg.cp, agg.cq, agg.cr, kk);
    if ((!$p_Llex1dx_Lex$__validGroupBounds__AI__I__I__Z($thiz, gb, kk, G))) {
      return $p_Llex1dx_Lex$__fallback$1__I__I__Llex1dx_Atoms__AI__T2($thiz, kk, G, a, groups);
    } else {
      var n = gb.a.length;
      if ((n <= 0)) {
        var $x_1 = new $ac_I(0);
      } else {
        var array = new $ac_I(n);
        var i = 0;
        while ((i < n)) {
          var $x_2 = i;
          var x0 = i;
          array.a[$x_2] = groups.a[gb.a[x0]];
          i = ((1 + i) | 0);
        }
        var $x_1 = array;
      }
      return new $c_T2($x_1, false);
    }
  } catch (e) {
    var e$2 = ((e instanceof $c_jl_Throwable) ? e : new $c_sjs_js_JavaScriptException(e));
    matchAlts1: {
      matchAlts2: {
        if ((e$2 instanceof $c_jl_IllegalStateException)) {
          break matchAlts2;
        }
        if (false) {
          break matchAlts2;
        }
        break matchAlts1;
      }
      return $p_Llex1dx_Lex$__fallback$1__I__I__Llex1dx_Atoms__AI__T2($thiz, kk, G, a, groups);
    }
    throw ((e$2 instanceof $c_sjs_js_JavaScriptException) ? e$2.bH : e$2);
  }
}
function $p_Llex1dx_Lex$__ckmeansOnGroups__Llex1dx_Atoms__AI__I__AI($thiz, a, groups, kk) {
  if (a.aX) {
    return $m_Llex1dx_Exact$().gJ(a, groups, kk);
  } else if ((((((-1) + groups.a.length) | 0) === a.bo) && $m_ju_Arrays$().f7(groups, a.ag))) {
    return $m_Llex1dx_Exact$().f2(a, kk);
  } else {
    var G = (((-1) + groups.a.length) | 0);
    var $x_3 = $m_Llex1dx_Exact$();
    if ((G <= 0)) {
      var $x_1 = new $ac_D(0);
    } else {
      var array = new $ac_D(G);
      var i = 0;
      while ((i < G)) {
        var $x_2 = i;
        var x0 = i;
        array.a[$x_2] = a.an(groups.a[x0], groups.a[((1 + x0) | 0)]);
        i = ((1 + i) | 0);
      }
      var $x_1 = array;
    }
    return $x_3.g3(groups, $x_1, kk);
  }
}
function $p_Llex1dx_Lex$__isNonDecreasing__AD__Z($thiz, a) {
  var i = 1;
  while ((i < a.a.length)) {
    if ((a.a[i] < a.a[(((-1) + i) | 0)])) {
      return false;
    }
    i = ((1 + i) | 0);
  }
  return true;
}
function $p_Llex1dx_Lex$__countDistinct__AD__I($thiz, sorted) {
  if ((sorted.a.length === 0)) {
    return 0;
  } else {
    var d = 1;
    var i = 1;
    while ((i < sorted.a.length)) {
      if ((sorted.a[i] !== sorted.a[(((-1) + i) | 0)])) {
        d = ((1 + d) | 0);
      }
      i = ((1 + i) | 0);
    }
    return d;
  }
}
function $p_Llex1dx_Lex$__aggAtoms__Llex1dx_Atoms__AI__T3($thiz, a, groups) {
  var G = (((-1) + groups.a.length) | 0);
  var w = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([G])));
  var wx = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([G])));
  var wx2 = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([G])));
  var i = 0;
  while ((i < G)) {
    var lo = groups.a[i];
    var hi = groups.a[((1 + i) | 0)];
    if (a.aX) {
      var W = a.b8(lo, hi);
      var mu = a.an(lo, hi);
      w.a[i] = W;
      wx.a[i] = (W * mu);
      wx2.a[i] = ((W * mu) * mu);
    } else {
      var c = ((hi - lo) | 0);
      var mu$2 = a.an(lo, hi);
      w.a[i] = c;
      wx.a[i] = (c * mu$2);
      wx2.a[i] = ((c * mu$2) * mu$2);
    }
    i = ((1 + i) | 0);
  }
  return new $c_T3(w, wx, wx2);
}
function $p_Llex1dx_Lex$__mapRaw__AI__AI__Z__AI($thiz, b, elemStart, sigGrouped) {
  if ((!sigGrouped)) {
    return b;
  } else {
    var n = b.a.length;
    if ((n <= 0)) {
      return new $ac_I(0);
    } else {
      var array = new $ac_I(n);
      var i = 0;
      while ((i < n)) {
        var $x_1 = i;
        var x0 = i;
        array.a[$x_1] = elemStart.a[b.a[x0]];
        i = ((1 + i) | 0);
      }
      return array;
    }
  }
}
function $p_Llex1dx_Lex$__binMomentsUnweighted__AD__I__I__T2($thiz, sorted, lo, hi) {
  var n = ((hi - lo) | 0);
  if ((n <= 0)) {
    return new $c_T2(0.0, 0.0);
  } else {
    var origin = sorted.a[lo];
    var scale = 0.0;
    var e = lo;
    while ((e < hi)) {
      var x = (sorted.a[e] - origin);
      var ad = (+Math.abs(x));
      if ((ad > scale)) {
        scale = ad;
      }
      e = ((1 + e) | 0);
    }
    if ((!(scale > 0.0))) {
      var $x_2 = true;
    } else {
      var x$1 = scale;
      var $x_2 = ((x$1 === Infinity) || (x$1 === (-Infinity)));
    }
    if ($x_2) {
      var $x_1 = true;
    } else {
      var x$2 = scale;
      var $x_1 = (x$2 !== x$2);
    }
    if ($x_1) {
      return new $c_T2(origin, 0.0);
    } else {
      var s = 0.0;
      var q = 0.0;
      e = lo;
      while ((e < hi)) {
        var t = ((sorted.a[e] - origin) / scale);
        s = (s + t);
        q = (q + (t * t));
        e = ((1 + e) | 0);
      }
      var mean = (origin + (scale * (s / n)));
      var u = (q - ((s * s) / n));
      return new $c_T2(mean, ((scale * scale) * ((u > 0.0) ? u : 0.0)));
    }
  }
}
function $p_Llex1dx_Lex$__binMomentsWeighted__AD__AD__I__I__T2($thiz, sorted, w, lo, hi) {
  if ((hi <= lo)) {
    return new $c_T2(0.0, 0.0);
  } else {
    var origin = sorted.a[lo];
    var wscale = 0.0;
    var xscale = 0.0;
    var e = lo;
    while ((e < hi)) {
      if ((w.a[e] > wscale)) {
        wscale = w.a[e];
      }
      var x = (sorted.a[e] - origin);
      var ad = (+Math.abs(x));
      if ((ad > xscale)) {
        xscale = ad;
      }
      e = ((1 + e) | 0);
    }
    if ((!(wscale > 0.0))) {
      var $x_2 = true;
    } else {
      var x$1 = wscale;
      var $x_2 = ((x$1 === Infinity) || (x$1 === (-Infinity)));
    }
    if ($x_2) {
      var $x_1 = true;
    } else {
      var x$2 = wscale;
      var $x_1 = (x$2 !== x$2);
    }
    if ($x_1) {
      return new $c_T2(origin, 0.0);
    } else {
      if ((!(xscale > 0.0))) {
        var $x_4 = true;
      } else {
        var x$3 = xscale;
        var $x_4 = ((x$3 === Infinity) || (x$3 === (-Infinity)));
      }
      if ($x_4) {
        var $x_3 = true;
      } else {
        var x$4 = xscale;
        var $x_3 = (x$4 !== x$4);
      }
      if ($x_3) {
        return new $c_T2(origin, 0.0);
      } else {
        var W = 0.0;
        var S = 0.0;
        var Q = 0.0;
        e = lo;
        while ((e < hi)) {
          var wt = (w.a[e] / wscale);
          var t = ((sorted.a[e] - origin) / xscale);
          W = (W + wt);
          S = (S + (wt * t));
          Q = (Q + ((wt * t) * t));
          e = ((1 + e) | 0);
        }
        if ((!(W > 0.0))) {
          return new $c_T2(origin, 0.0);
        } else {
          var mean = (origin + (xscale * (S / W)));
          var u = (Q - ((S * S) / W));
          return new $c_T2(mean, (((wscale * xscale) * xscale) * ((u > 0.0) ? u : 0.0)));
        }
      }
    }
  }
}
function $p_Llex1dx_Lex$__summarize__AD__AI__I__I__I__I__I__Z__T__Llex1dx_Result($thiz, sorted, b, D, Dprime, sig, sweeps, moves, presorted, solverUsed) {
  var k = (((-1) + b.a.length) | 0);
  var counts = $m_jl_reflect_Array$().f($d_I.l(), new $ac_I(new Int32Array([k])));
  var means = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([k])));
  var upper = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([k])));
  var sse = 0.0;
  var bin = 0;
  while ((bin < k)) {
    var lo = b.a[bin];
    var hi = b.a[((1 + bin) | 0)];
    matchResult11: {
      var \u03b43$___1;
      var \u03b43$___2;
      var x19 = $p_Llex1dx_Lex$__binMomentsUnweighted__AD__I__I__T2($thiz, sorted, lo, hi);
      if ((x19 !== null)) {
        var \u03b43$___1 = (+x19.Y);
        var \u03b43$___2 = (+x19.a0);
        break matchResult11;
      }
      throw new $c_s_MatchError(x19);
    }
    var mean$2 = (+\u03b43$___1);
    var part$2 = (+\u03b43$___2);
    sse = (sse + part$2);
    counts.a[bin] = ((hi - lo) | 0);
    means.a[bin] = mean$2;
    upper.a[bin] = sorted.a[(((-1) + hi) | 0)];
    bin = ((1 + bin) | 0);
  }
  return new $c_Llex1dx_Result(b.O(), counts, means, upper, sse, D, Dprime, sig, sweeps, moves, presorted, solverUsed);
}
function $p_Llex1dx_Lex$__summarizeWeighted__AD__AD__AI__I__I__I__I__I__Z__T__Llex1dx_Result($thiz, sorted, w, b, D, Dprime, sig, sweeps, moves, presorted, solverUsed) {
  var k = (((-1) + b.a.length) | 0);
  var counts = $m_jl_reflect_Array$().f($d_I.l(), new $ac_I(new Int32Array([k])));
  var means = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([k])));
  var upper = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([k])));
  var sse = 0.0;
  var bin = 0;
  while ((bin < k)) {
    var lo = b.a[bin];
    var hi = b.a[((1 + bin) | 0)];
    matchResult12: {
      var \u03b44$___1;
      var \u03b44$___2;
      var x22 = $p_Llex1dx_Lex$__binMomentsWeighted__AD__AD__I__I__T2($thiz, sorted, w, lo, hi);
      if ((x22 !== null)) {
        var \u03b44$___1 = (+x22.Y);
        var \u03b44$___2 = (+x22.a0);
        break matchResult12;
      }
      throw new $c_s_MatchError(x22);
    }
    var mean$2 = (+\u03b44$___1);
    var part$2 = (+\u03b44$___2);
    sse = (sse + part$2);
    counts.a[bin] = ((hi - lo) | 0);
    means.a[bin] = mean$2;
    upper.a[bin] = sorted.a[(((-1) + hi) | 0)];
    bin = ((1 + bin) | 0);
  }
  return new $c_Llex1dx_Result(b.O(), counts, means, upper, sse, D, Dprime, sig, sweeps, moves, presorted, solverUsed);
}
function $p_Llex1dx_Lex$__less$1__D__D__D__D__Z($thiz, xa, wa, xb, wb) {
  return ((xa < xb) || ((xa === xb) && (wa < wb)));
}
function $p_Llex1dx_Lex$__fallback$1__I__I__Llex1dx_Atoms__AI__T2($thiz, kk$1, G$1, a$1, groups$1) {
  $p_Llex1dx_Lex$__checkCkmeansFallbackBudgetImpl__I__I__Z__V($thiz, kk$1, G$1, (!a$1.aX));
  return new $c_T2($p_Llex1dx_Lex$__ckmeansOnGroups__Llex1dx_Atoms__AI__I__AI($thiz, a$1, groups$1, kk$1), true);
}
/** @constructor */
function $c_Llex1dx_Lex$() {
  this.gO = $L0;
  this.gO = new $c_RTLong((-2147483648), 0);
}
$p = $c_Llex1dx_Lex$.prototype = new $h_O();
$p.constructor = $c_Llex1dx_Lex$;
/** @constructor */
function $h_Llex1dx_Lex$() {
}
$h_Llex1dx_Lex$.prototype = $p;
var $d_Llex1dx_Lex$ = new $TypeData().i($c_Llex1dx_Lex$, "lex1dx.Lex$", ({
  bY: 1
}));
var $n_Llex1dx_Lex$;
function $m_Llex1dx_Lex$() {
  if ((!$n_Llex1dx_Lex$)) {
    $n_Llex1dx_Lex$ = new $c_Llex1dx_Lex$();
  }
  return $n_Llex1dx_Lex$;
}
function $p_Llex1dx_Refine__window__I__Z__Z($thiz, x, tie) {
  var hasB = (((2 + x) | 0) < $thiz.aO.a.length);
  var al = $thiz.aO.a[(((-1) + x) | 0)];
  var l = $thiz.aO.a[x];
  var r = $thiz.aO.a[((1 + x) | 0)];
  var br = (hasB ? $thiz.aO.a[((2 + x) | 0)] : r);
  var id = $thiz.t.dF;
  var xPieces = ((1 + ((id.a[(((-1) + r) | 0)] - id.a[l]) | 0)) | 0);
  var aPieces = ((1 + ((id.a[(((-1) + l) | 0)] - id.a[al]) | 0)) | 0);
  var bPieces = (hasB ? ((1 + ((id.a[(((-1) + br) | 0)] - id.a[r]) | 0)) | 0) : 0);
  var x$1 = $thiz.t.ag.a[((1 + id.a[l]) | 0)];
  var giveL = ((x$1 < r) ? x$1 : r);
  var x$2 = $thiz.t.ag.a[id.a[(((-1) + l) | 0)]];
  var takeL = ((x$2 > al) ? x$2 : al);
  var x$3 = $thiz.t.ag.a[id.a[(((-1) + r) | 0)]];
  var giveR = ((x$3 > l) ? x$3 : l);
  if (hasB) {
    var x$4 = $thiz.t.ag.a[((1 + id.a[r]) | 0)];
    var takeR = ((x$4 < br) ? x$4 : br);
  } else {
    var takeR = r;
  }
  var firstDone = 0;
  var best = (-1);
  var bestDelta = 0.0;
  var bestMag = 0.0;
  var bestL = 0;
  var bestR = 0;
  var j = 0;
  while ((j < 8)) {
    var lo = $m_Llex1dx_Refine$().ft.a[j];
    var ro = $m_Llex1dx_Refine$().fu.a[j];
    var gives = ((((lo === 1) ? 1 : 0) + ((ro === 1) ? 1 : 0)) | 0);
    if ((((((lo !== 2) || (aPieces >= 2)) && ((ro === 0) || hasB)) && ((ro !== 2) || (bPieces >= 2))) && (((lo === 2) || (ro === 2)) || (xPieces > gives)))) {
      var nl = ((lo === 0) ? l : ((lo === 1) ? giveL : takeL));
      var nr = ((ro === 0) ? r : ((ro === 1) ? giveR : takeR));
      $thiz.aF = 0.0;
      if (((lo === 1) && (ro === 2))) {
        var delta = ($p_Llex1dx_Refine__shift__I__I__I__I__D($thiz, l, r, nr, br) + $p_Llex1dx_Refine__shift__I__I__I__I__D($thiz, al, l, nl, nr));
      } else {
        if (((firstDone & (1 << lo)) === 0)) {
          $thiz.ey.a[lo] = $p_Llex1dx_Refine__shift__I__I__I__I__D($thiz, al, l, nl, r);
          $thiz.ez.a[lo] = $thiz.aF;
          firstDone = (firstDone | (1 << lo));
        }
        $thiz.aF = $thiz.ez.a[lo];
        var delta = ($thiz.ey.a[lo] + $p_Llex1dx_Refine__shift__I__I__I__I__D($thiz, nl, r, nr, br));
      }
      var larger = ((best >= 0) && ((nr > bestR) || ((nr === bestR) && (nl > bestL))));
      if (tie) {
        if ((((nr > r) || ((nr === r) && (nl > l))) && ((+Math.abs(delta)) <= ($thiz.eA * $thiz.aF)))) {
          var before = $p_Llex1dx_Refine__localWindowSse__I__I__I__I__Z__D($thiz, al, l, r, br, hasB);
          var after = $p_Llex1dx_Refine__localWindowSse__I__I__I__I__Z__D($thiz, al, nl, nr, br, hasB);
          var loc = (after - before);
          var locMag = ((+Math.abs(before)) + (+Math.abs(after)));
          if ((((+Math.abs(loc)) <= ($thiz.eA * locMag)) && ((best < 0) || larger))) {
            best = j;
            bestL = nl;
            bestR = nr;
          }
        }
      } else if ((((best < 0) || (delta < bestDelta)) || ((delta === bestDelta) && larger))) {
        best = j;
        bestDelta = delta;
        bestMag = $thiz.aF;
        bestL = nl;
        bestR = nr;
      }
    }
    j = ((1 + j) | 0);
  }
  if (((best >= 0) && (tie || (bestDelta < ((-$thiz.fq) * bestMag))))) {
    $thiz.aO.a[x] = bestL;
    $thiz.aO.a[((1 + x) | 0)] = bestR;
    $thiz.dO = ((1 + $thiz.dO) | 0);
    $thiz.fp.z($thiz.aO);
    return true;
  } else {
    return false;
  }
}
function $p_Llex1dx_Refine__localSse__I__I__D($thiz, lo, hi) {
  if ((hi <= lo)) {
    return 0.0;
  } else {
    var origin = $thiz.t.cj.a[lo];
    if ($thiz.t.aX) {
      var wscale = 0.0;
      var xscale = 0.0;
      var e = lo;
      while ((e < hi)) {
        if (($thiz.t.dG.a[e] > wscale)) {
          wscale = $thiz.t.dG.a[e];
        }
        var x = ($thiz.t.cj.a[e] - origin);
        var ad = (+Math.abs(x));
        if ((ad > xscale)) {
          xscale = ad;
        }
        e = ((1 + e) | 0);
      }
      if (((!(wscale > 0.0)) || (!(xscale > 0.0)))) {
        return 0.0;
      } else {
        var W = 0.0;
        var S = 0.0;
        var Q = 0.0;
        e = lo;
        while ((e < hi)) {
          var wt = ($thiz.t.dG.a[e] / wscale);
          var t = (($thiz.t.cj.a[e] - origin) / xscale);
          W = (W + wt);
          S = (S + (wt * t));
          Q = (Q + ((wt * t) * t));
          e = ((1 + e) | 0);
        }
        if ((!(W > 0.0))) {
          return 0.0;
        } else {
          var s = (Q - ((S * S) / W));
          return (((wscale * xscale) * xscale) * ((s > 0.0) ? s : 0.0));
        }
      }
    } else {
      var xscale$2 = 0.0;
      var e$2 = lo;
      while ((e$2 < hi)) {
        var x$1 = ($thiz.t.cj.a[e$2] - origin);
        var ad$2 = (+Math.abs(x$1));
        if ((ad$2 > xscale$2)) {
          xscale$2 = ad$2;
        }
        e$2 = ((1 + e$2) | 0);
      }
      if ((!(xscale$2 > 0.0))) {
        return 0.0;
      } else {
        var n = ((hi - lo) | 0);
        var S$2 = 0.0;
        var Q$2 = 0.0;
        e$2 = lo;
        while ((e$2 < hi)) {
          var t$2 = (($thiz.t.cj.a[e$2] - origin) / xscale$2);
          S$2 = (S$2 + t$2);
          Q$2 = (Q$2 + (t$2 * t$2));
          e$2 = ((1 + e$2) | 0);
        }
        var s$2 = (Q$2 - ((S$2 * S$2) / n));
        return ((xscale$2 * xscale$2) * ((s$2 > 0.0) ? s$2 : 0.0));
      }
    }
  }
}
function $p_Llex1dx_Refine__localWindowSse__I__I__I__I__Z__D($thiz, al, l, r, br, hasB) {
  var s = ($p_Llex1dx_Refine__localSse__I__I__D($thiz, al, l) + $p_Llex1dx_Refine__localSse__I__I__D($thiz, l, r));
  return (hasB ? (s + $p_Llex1dx_Refine__localSse__I__I__D($thiz, r, br)) : s);
}
function $p_Llex1dx_Refine__shift__I__I__I__I__D($thiz, lo, mid, to, hi) {
  if ((to === mid)) {
    return 0.0;
  } else if ($thiz.t.aX) {
    return $p_Llex1dx_Refine__weightedShift__I__I__I__I__D($thiz, lo, mid, to, hi);
  } else {
    var x = ((to - mid) | 0);
    var k = ((x < 0) ? ((-x) | 0) : x);
    var g = $thiz.t.dH.a[$thiz.t.dF.a[((to < mid) ? to : mid)]];
    var right = (to > mid);
    var n1 = (right ? ((hi - mid) | 0) : ((mid - lo) | 0));
    var m1 = (right ? $thiz.t.an(mid, hi) : $thiz.t.an(lo, mid));
    var n2 = (right ? ((mid - lo) | 0) : ((hi - mid) | 0));
    var m2 = (right ? $thiz.t.an(lo, mid) : $thiz.t.an(mid, hi));
    var w1 = ((k * n1) / (n1 - k));
    var w2 = ((k * n2) / (n2 + k));
    var x$1 = (g - m2);
    var $x_1 = Math.abs(x$1);
    var x$2 = (m1 - m2);
    var s1 = ((+$x_1) + (+Math.abs(x$2)));
    var x$3 = (g - m2);
    var $x_2 = Math.abs(x$3);
    var x$4 = (m2 - m2);
    var s2 = ((+$x_2) + (+Math.abs(x$4)));
    $thiz.aF = ($thiz.aF + (((w2 * s2) * s2) + ((w1 * s1) * s1)));
    return (((w2 * (g - m2)) * (g - m2)) - ((w1 * (g - m1)) * (g - m1)));
  }
}
function $p_Llex1dx_Refine__weightedShift__I__I__I__I__D($thiz, lo, mid, to, hi) {
  var p0 = ((to < mid) ? to : mid);
  var p1 = ((to > mid) ? to : mid);
  var wp = $thiz.t.b8(p0, p1);
  if ((wp === 0.0)) {
    return 0.0;
  } else {
    var right = (to > mid);
    var w1 = (right ? $thiz.t.b8(mid, hi) : $thiz.t.b8(lo, mid));
    var w2 = (right ? $thiz.t.b8(lo, mid) : $thiz.t.b8(mid, hi));
    var m1 = (right ? $thiz.t.an(mid, hi) : $thiz.t.an(lo, mid));
    var m2 = (right ? $thiz.t.an(lo, mid) : $thiz.t.an(mid, hi));
    if ((w1 > wp)) {
      var g = $thiz.t.dH.a[$thiz.t.dF.a[p0]];
      var ww1 = ((wp * w1) / (w1 - wp));
      var ww2 = ((wp * w2) / (w2 + wp));
      var x = (g - m2);
      var $x_1 = Math.abs(x);
      var x$1 = (m1 - m2);
      var s1 = ((+$x_1) + (+Math.abs(x$1)));
      var x$2 = (g - m2);
      var $x_2 = Math.abs(x$2);
      var x$3 = (m2 - m2);
      var s2 = ((+$x_2) + (+Math.abs(x$3)));
      $thiz.aF = ($thiz.aF + (((ww2 * s2) * s2) + ((ww1 * s1) * s1)));
      return (((ww2 * (g - m2)) * (g - m2)) - ((ww1 * (g - m1)) * (g - m1)));
    } else {
      var before = ($thiz.t.ef(lo, mid) + $thiz.t.ef(mid, hi));
      var after = ($thiz.t.ef(lo, to) + $thiz.t.ef(to, hi));
      $thiz.aF = ($thiz.aF + ((+Math.abs(before)) + (+Math.abs(after))));
      return (after - before);
    }
  }
}
function $p_Llex1dx_Refine__pass$1__I__Z__Z($thiz, top$1, tie) {
  var any = false;
  var improved = true;
  var seen = $ct_scm_HashSet__(new $c_scm_HashSet());
  while (improved) {
    if ((!tie)) {
      $thiz.dP = ((1 + $thiz.dP) | 0);
    }
    improved = false;
    var x = top$1;
    while ((x >= 1)) {
      if ($p_Llex1dx_Refine__window__I__Z__Z($thiz, x, tie)) {
        improved = true;
        any = true;
      }
      x = (((-1) + x) | 0);
    }
    if (improved) {
      var this$2 = $m_s_Predef$().fk($thiz.aO);
      var $x_1 = (!seen.f1($m_sci_Vector$().gn(this$2)));
    } else {
      var $x_1 = false;
    }
    if ($x_1) {
      improved = false;
    }
  }
  return any;
}
/** @constructor */
function $c_Llex1dx_Refine(a, b, tolerance, onMove) {
  this.t = null;
  this.aO = null;
  this.fq = 0.0;
  this.fp = null;
  this.dP = 0;
  this.dO = 0;
  this.aF = 0.0;
  this.eA = 0.0;
  this.ey = null;
  this.ez = null;
  this.t = a;
  this.aO = b;
  this.fq = tolerance;
  this.fp = onMove;
  this.dP = 0;
  this.dO = 0;
  this.aF = 0.0;
  this.eA = (a.aX ? 0.0 : $m_Llex1dx_Refine$().fr);
  this.ey = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([3])));
  this.ez = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([3])));
}
$p = $c_Llex1dx_Refine.prototype = new $h_O();
$p.constructor = $c_Llex1dx_Refine;
/** @constructor */
function $h_Llex1dx_Refine() {
}
$h_Llex1dx_Refine.prototype = $p;
$p.iI = (function() {
  var k = (((-1) + this.aO.a.length) | 0);
  if ((k >= 2)) {
    var top = ((k === 2) ? 1 : (((-2) + k) | 0));
    $p_Llex1dx_Refine__pass$1__I__Z__Z(this, top, false);
    var round = 0;
    while ((((round < $m_Llex1dx_Refine$().fs) && $p_Llex1dx_Refine__pass$1__I__Z__Z(this, top, true)) && $p_Llex1dx_Refine__pass$1__I__Z__Z(this, top, false))) {
      round = ((1 + round) | 0);
    }
  }
});
var $d_Llex1dx_Refine = new $TypeData().i($c_Llex1dx_Refine, "lex1dx.Refine", ({
  c4: 1
}));
/** @constructor */
function $c_Llex1dx_Refine$() {
  this.ft = null;
  this.fu = null;
  this.fs = 0;
  this.fr = 0.0;
  $n_Llex1dx_Refine$ = this;
  this.ft = new $ac_I(new Int32Array([1, 1, 0, 2, 0, 2, 1, 2]));
  this.fu = new $ac_I(new Int32Array([1, 0, 1, 0, 2, 1, 2, 2]));
  this.fs = 8;
  this.fr = (4.0 * $m_jl_Math$().gG(1.0));
}
$p = $c_Llex1dx_Refine$.prototype = new $h_O();
$p.constructor = $c_Llex1dx_Refine$;
/** @constructor */
function $h_Llex1dx_Refine$() {
}
$h_Llex1dx_Refine$.prototype = $p;
$p.h9 = (function() {
  return new $c_sjsr_AnonFunction1_$$Lambda$3aa60c34ef08a878abffbf4628007cc68fa3c7ab(((_$1) => (void 0)));
});
var $d_Llex1dx_Refine$ = new $TypeData().i($c_Llex1dx_Refine$, "lex1dx.Refine$", ({
  c5: 1
}));
var $n_Llex1dx_Refine$;
function $m_Llex1dx_Refine$() {
  if ((!$n_Llex1dx_Refine$)) {
    $n_Llex1dx_Refine$ = new $c_Llex1dx_Refine$();
  }
  return $n_Llex1dx_Refine$;
}
/** @constructor */
function $c_Llex1dx_SigGroup$() {
}
$p = $c_Llex1dx_SigGroup$.prototype = new $h_O();
$p.constructor = $c_Llex1dx_SigGroup$;
/** @constructor */
function $h_Llex1dx_SigGroup$() {
}
$h_Llex1dx_SigGroup$.prototype = $p;
$p.gD = (function(x, s) {
  if ((x === 0.0)) {
    return 0.0;
  } else {
    var x$1 = (+Math.abs(x));
    var x$2 = (+Math.log10(x$1));
    var e = $doubleToInt((+Math.floor(x$2)));
    var y = ((1 + ((e - s) | 0)) | 0);
    var q = (+Math.pow(10.0, y));
    if ((((!(q > 0.0)) || ((q === Infinity) || (q === (-Infinity)))) || (q !== q))) {
      return x;
    } else {
      var key = ($m_jl_Math$().iH((x / q)) * q);
      return (((key !== key) || ((key === Infinity) || (key === (-Infinity)))) ? x : key);
    }
  }
});
$p.gp = (function(sorted, sig) {
  var n = sorted.a.length;
  var capacity = 0;
  var size = 0;
  var jsElems = null;
  capacity = 0;
  size = 0;
  jsElems = [];
  var capacity$1 = 0;
  var size$1 = 0;
  var jsElems$1 = null;
  capacity$1 = 0;
  size$1 = 0;
  jsElems$1 = [];
  var capacity$2 = 0;
  var size$2 = 0;
  var jsElems$2 = null;
  capacity$2 = 0;
  size$2 = 0;
  jsElems$2 = [];
  var i = 0;
  while ((i < n)) {
    var kk = this.gD(sorted.a[i], sig);
    var j = ((1 + i) | 0);
    var s = sorted.a[i];
    while (((j < n) && (this.gD(sorted.a[j], sig) === kk))) {
      s = (s + sorted.a[j]);
      j = ((1 + j) | 0);
    }
    var elem = i;
    jsElems.push(elem);
    var elem$1 = (s / ((j - i) | 0));
    jsElems$1.push(elem$1);
    var elem$2 = ((j - i) | 0);
    jsElems$2.push(elem$2);
    i = j;
  }
  jsElems.push(n);
  return new $c_Llex1dx_SigGroup$Groups(new $ac_I(new Int32Array(jsElems)), new $ac_D(new Float64Array(jsElems$1)), new $ac_D(new Float64Array(jsElems$2)));
});
var $d_Llex1dx_SigGroup$ = new $TypeData().i($c_Llex1dx_SigGroup$, "lex1dx.SigGroup$", ({
  c6: 1
}));
var $n_Llex1dx_SigGroup$;
function $m_Llex1dx_SigGroup$() {
  if ((!$n_Llex1dx_SigGroup$)) {
    $n_Llex1dx_SigGroup$ = new $c_Llex1dx_SigGroup$();
  }
  return $n_Llex1dx_SigGroup$;
}
function $p_Llex1dx_Wilber$__pathToBounds__AI__I__AI($thiz, path, n) {
  var p = $m_sc_ArrayOps$().hJ($m_sc_ArrayOps$().j0(path, $m_s_math_Ordering$Int$()));
  $m_scm_ArrayBuffer$();
  var b = $ct_scm_ArrayBuffer__(new $c_scm_ArrayBuffer());
  var this$6 = new $c_sc_ArrayOps$WithFilter(new $c_sjsr_AnonFunction1_$$Lambda$3aa60c34ef08a878abffbf4628007cc68fa3c7ab(((gi) => {
    var gi$1 = (gi | 0);
    return ((gi$1 >= 0) && (gi$1 <= n));
  })), p);
  var len = $m_jl_reflect_Array$().X(this$6.eN);
  var i = 0;
  while ((i < len)) {
    var x = $m_sr_ScalaRunTime$().L(this$6.eN, i);
    if ((!(!this$6.fz.z(x)))) {
      b.aj((x | 0));
    }
    i = ((1 + i) | 0);
  }
  if (($f_sc_SeqOps__isEmpty__Z(b) || ((b.l(0) | 0) !== 0))) {
    b.ih(0, 0);
  }
  if ((($f_sc_IndexedSeqOps__last__O(b) | 0) !== n)) {
    b.aj(n);
  }
  if ((b.i >= 0)) {
    var destination = new $ac_I(b.i);
    b.ac(destination, 0, 2147483647);
    return destination;
  } else {
    var capacity = 0;
    var size = 0;
    var jsElems = null;
    capacity = 0;
    size = 0;
    jsElems = [];
    var it = b.cz().m();
    while (it.g()) {
      var elem = it.e();
      var unboxedElem = ((elem === null) ? 0 : elem);
      jsElems.push(unboxedElem);
    }
    return new $ac_I(new Int32Array(jsElems));
  }
}
/** @constructor */
function $c_Llex1dx_Wilber$() {
}
$p = $c_Llex1dx_Wilber$.prototype = new $h_O();
$p.constructor = $c_Llex1dx_Wilber$;
/** @constructor */
function $h_Llex1dx_Wilber$() {
}
$h_Llex1dx_Wilber$.prototype = $p;
$p.hp = (function(w, wx, wx2, k) {
  var n = w.a.length;
  if ((k >= n)) {
    var n$1 = ((1 + n) | 0);
    if ((n$1 <= 0)) {
      return new $ac_I(0);
    } else {
      var array = new $ac_I(n$1);
      var i = 0;
      while ((i < n$1)) {
        array.a[i] = i;
        i = ((1 + i) | 0);
      }
      return array;
    }
  }
  if ((k <= 1)) {
    return new $ac_I(new Int32Array([0, n]));
  }
  return $p_Llex1dx_Wilber$__pathToBounds__AI__I__AI(this, new $c_Llex1dx_Wilber$Solver(new $c_Llex1dx_Wilber$IntervalSum(w, wx, wx2)).hr(k), n);
});
var $d_Llex1dx_Wilber$ = new $TypeData().i($c_Llex1dx_Wilber$, "lex1dx.Wilber$", ({
  ca: 1
}));
var $n_Llex1dx_Wilber$;
function $m_Llex1dx_Wilber$() {
  if ((!$n_Llex1dx_Wilber$)) {
    $n_Llex1dx_Wilber$ = new $c_Llex1dx_Wilber$();
  }
  return $n_Llex1dx_Wilber$;
}
/** @constructor */
function $c_Llex1dx_Wilber$IntervalSum(w, wx, wx2) {
  this.cm = 0;
  this.dS = null;
  this.dR = null;
  this.dQ = null;
  this.cm = w.a.length;
  this.dS = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([((1 + this.cm) | 0)])));
  this.dR = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([((1 + this.cm) | 0)])));
  this.dQ = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([((1 + this.cm) | 0)])));
  var W = 0.0;
  var S = 0.0;
  var Q = 0.0;
  var i = 1;
  while ((i <= this.cm)) {
    W = (W + w.a[(((-1) + i) | 0)]);
    S = (S + wx.a[(((-1) + i) | 0)]);
    Q = (Q + wx2.a[(((-1) + i) | 0)]);
    this.dS.a[i] = W;
    this.dR.a[i] = S;
    this.dQ.a[i] = Q;
    i = ((1 + i) | 0);
  }
}
$p = $c_Llex1dx_Wilber$IntervalSum.prototype = new $h_O();
$p.constructor = $c_Llex1dx_Wilber$IntervalSum;
/** @constructor */
function $h_Llex1dx_Wilber$IntervalSum() {
}
$h_Llex1dx_Wilber$IntervalSum.prototype = $p;
$p.iF = (function(i, j) {
  return (this.dS.a[j] - this.dS.a[i]);
});
$p.iD = (function(i, j) {
  return (this.dR.a[j] - this.dR.a[i]);
});
$p.iE = (function(i, j) {
  return (this.dQ.a[j] - this.dQ.a[i]);
});
$p.gk = (function(start, i) {
  if ((i <= start)) {
    return 0.0;
  } else {
    var S = this.iD(start, ((1 + i) | 0));
    var S2 = this.iE(start, ((1 + i) | 0));
    var W = this.iF(start, ((1 + i) | 0));
    if ((W === 0.0)) {
      return 0.0;
    } else {
      var c = (S2 - ((S * S) / W));
      return ((c < 0.0) ? 0.0 : c);
    }
  }
});
var $d_Llex1dx_Wilber$IntervalSum = new $TypeData().i($c_Llex1dx_Wilber$IntervalSum, "lex1dx.Wilber$IntervalSum", ({
  cb: 1
}));
function $p_Llex1dx_Wilber$Solver__weight__I__I__D($thiz, i, j) {
  return ((i >= j) ? 1.7976931348623157E308 : ($thiz.eC.gk(i, (((-1) + j) | 0)) + $thiz.co));
}
function $p_Llex1dx_Wilber$Solver__g__I__I__D($thiz, i, j) {
  return ($thiz.br.a[i] + $p_Llex1dx_Wilber$Solver__weight__I__I__D($thiz, i, j));
}
function $p_Llex1dx_Wilber$Solver__interpolationSearch__I__T2($thiz, k) {
  var loIntercept = 0.0;
  var loK = $thiz.aG;
  var hi = $thiz.eC.gk(0, (((-1) + $thiz.aG) | 0));
  var hiIntercept = hi;
  var hiK = 1;
  var cnt = 0;
  while (true) {
    cnt = ((1 + cnt) | 0);
    $thiz.co = ((hiIntercept - loIntercept) / ((loK - hiK) | 0));
    matchResult2: {
      var \u03b41$___1;
      var \u03b41$___2;
      var x4 = $p_Llex1dx_Wilber$Solver__wilber__T2($thiz);
      if ((x4 !== null)) {
        var \u03b41$___1 = (+x4.Y);
        var \u03b41$___2 = (x4.a0 | 0);
        break matchResult2;
      }
      throw new $c_s_MatchError(x4);
    }
    var valFound$2 = (+\u03b41$___1);
    var kFound$2 = (\u03b41$___2 | 0);
    if (((kFound$2 <= hiK) || (kFound$2 >= loK))) {
      return new $c_T2(false, kFound$2);
    }
    if ((kFound$2 > k)) {
      loK = kFound$2;
      loIntercept = (valFound$2 - (loK * $thiz.co));
    } else if ((kFound$2 < k)) {
      hi = $thiz.co;
      hiK = kFound$2;
      hiIntercept = (valFound$2 - (hiK * $thiz.co));
    } else {
      return new $c_T2(true, kFound$2);
    }
    if ((cnt > 1000)) {
      return new $c_T2(false, kFound$2);
    }
  }
}
function $p_Llex1dx_Wilber$Solver__wilber__T2($thiz) {
  var n = ((1 + $thiz.aG) | 0);
  if ((n <= 0)) {
    var $x_1 = new $ac_D(0);
  } else {
    var array = new $ac_D(n);
    var i = 0;
    while ((i < n)) {
      array.a[i] = 0.0;
      i = ((1 + i) | 0);
    }
    var $x_1 = array;
  }
  $thiz.br = $x_1;
  var n$1 = ((1 + $thiz.aG) | 0);
  if ((n$1 <= 0)) {
    var $x_2 = new $ac_I(0);
  } else {
    var array$1 = new $ac_I(n$1);
    var i$1 = 0;
    while ((i$1 < n$1)) {
      array$1.a[i$1] = 0;
      i$1 = ((1 + i$1) | 0);
    }
    var $x_2 = array$1;
  }
  $thiz.cn = $x_2;
  $thiz.br.a[0] = 0.0;
  var c = 0;
  var r = 0;
  while ((c < $thiz.aG)) {
    var x = ((1 + (((c << 1) - r) | 0)) | 0);
    var y = $thiz.aG;
    var p = ((x < y) ? x : y);
    matchResult3: {
      var \u03b42$___1;
      var \u03b42$___2;
      var x7 = $p_Llex1dx_Wilber$Solver__smawk__I__I__I__I__T2($thiz, r, c, ((1 + c) | 0), p);
      if ((x7 !== null)) {
        var \u03b42$___1 = x7.Y;
        var \u03b42$___2 = x7.a0;
        break matchResult3;
      }
      throw new $c_s_MatchError(x7);
    }
    var colMin$2 = \u03b42$___1;
    var bl$2 = \u03b42$___2;
    var j = ((1 + c) | 0);
    while ((j <= p)) {
      $thiz.br.a[j] = colMin$2.a[((j - ((1 + c) | 0)) | 0)];
      $thiz.cn.a[j] = bl$2.a[((j - ((1 + c) | 0)) | 0)];
      j = ((1 + j) | 0);
    }
    if ((((1 + c) | 0) <= (((-1) + p) | 0))) {
      matchResult4: {
        var \u03b43$___1;
        var \u03b43$___2;
        var x10 = $p_Llex1dx_Wilber$Solver__smawk__I__I__I__I__T2($thiz, ((1 + c) | 0), (((-1) + p) | 0), ((2 + c) | 0), p);
        if ((x10 !== null)) {
          var \u03b43$___1 = x10.Y;
          var \u03b43$___2 = x10.a0;
          break matchResult4;
        }
        throw new $c_s_MatchError(x10);
      }
      var hCol$2 = \u03b43$___1;
      var bl2$2 = \u03b43$___2;
      var j0 = ((1 + p) | 0);
      j = p;
      while ((j >= ((2 + c) | 0))) {
        if ((hCol$2.a[((j - ((2 + c) | 0)) | 0)] < $thiz.br.a[j])) {
          j0 = j;
        }
        j = (((-1) + j) | 0);
      }
      if ((j0 === ((1 + p) | 0))) {
        c = p;
      } else {
        $thiz.br.a[j0] = hCol$2.a[((j0 - ((2 + c) | 0)) | 0)];
        $thiz.cn.a[j0] = bl2$2.a[((j0 - ((2 + c) | 0)) | 0)];
        r = ((1 + c) | 0);
        c = j0;
      }
    } else {
      c = p;
    }
  }
  var m = $thiz.aG;
  var length = 0;
  while ((m > 0)) {
    m = $thiz.cn.a[m];
    length = ((1 + length) | 0);
  }
  return new $c_T2($thiz.br.a[$thiz.aG], length);
}
function $p_Llex1dx_Wilber$Solver__smawk__I__I__I__I__T2($thiz, i0, i1, j0, j1) {
  var n = ((1 + ((i1 - i0) | 0)) | 0);
  if ((n <= 0)) {
    var rows = new $ac_I(0);
  } else {
    var array = new $ac_I(n);
    var i = 0;
    while ((i < n)) {
      array.a[i] = ((i0 + i) | 0);
      i = ((1 + i) | 0);
    }
    var rows = array;
  }
  var n$1 = ((1 + ((j1 - j0) | 0)) | 0);
  if ((n$1 <= 0)) {
    var cols = new $ac_I(0);
  } else {
    var array$1 = new $ac_I(n$1);
    var i$1 = 0;
    while ((i$1 < n$1)) {
      array$1.a[i$1] = ((j0 + i$1) | 0);
      i$1 = ((1 + i$1) | 0);
    }
    var cols = array$1;
  }
  var columnMinimaIdx = $p_Llex1dx_Wilber$Solver__smawkInner__AI__I__AI__AI($thiz, cols, 1, rows);
  var res = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([columnMinimaIdx.a.length])));
  var idxes = $m_jl_reflect_Array$().f($d_I.l(), new $ac_I(new Int32Array([columnMinimaIdx.a.length])));
  var i$2 = 0;
  while ((i$2 < res.a.length)) {
    idxes.a[i$2] = rows.a[columnMinimaIdx.a[i$2]];
    res.a[i$2] = $p_Llex1dx_Wilber$Solver__g__I__I__D($thiz, idxes.a[i$2], cols.a[i$2]);
    i$2 = ((1 + i$2) | 0);
  }
  return new $c_T2(res, idxes);
}
function $p_Llex1dx_Wilber$Solver__smawkInner__AI__I__AI__AI($thiz, columns, e, rows) {
  var nn = columns.a.length;
  var resultSize = $intDiv((((-1) + ((nn + e) | 0)) | 0), e);
  if ((rows.a.length === 1)) {
    if ((resultSize <= 0)) {
      return new $ac_I(0);
    } else {
      var array = new $ac_I(resultSize);
      var i = 0;
      while ((i < resultSize)) {
        array.a[i] = 0;
        i = ((1 + i) | 0);
      }
      return array;
    }
  }
  $m_scm_ArrayBuffer$();
  var newRows = $ct_scm_ArrayBuffer__(new $c_scm_ArrayBuffer());
  $m_scm_ArrayBuffer$();
  var translate = $ct_scm_ArrayBuffer__(new $c_scm_ArrayBuffer());
  if ((resultSize < rows.a.length)) {
    var i$1 = 0;
    while ((i$1 < rows.a.length)) {
      var r = rows.a[i$1];
      while (((!$f_sc_SeqOps__isEmpty__Z(newRows)) && ($p_Llex1dx_Wilber$Solver__g__I__I__D($thiz, r, columns.a[Math.imul(e, (((-1) + newRows.i) | 0))]) <= $p_Llex1dx_Wilber$Solver__g__I__I__D($thiz, ($f_sc_IndexedSeqOps__last__O(newRows) | 0), columns.a[Math.imul(e, (((-1) + newRows.i) | 0))])))) {
        $f_scm_Buffer__dropRightInPlace__I__scm_Buffer(newRows, 1);
        $f_scm_Buffer__dropRightInPlace__I__scm_Buffer(translate, 1);
      }
      if ((Math.imul(e, newRows.i) < nn)) {
        newRows.aj(r);
        translate.aj(i$1);
      }
      i$1 = ((1 + i$1) | 0);
    }
  } else {
    var i$2 = 0;
    while ((i$2 < rows.a.length)) {
      newRows.aj(rows.a[i$2]);
      translate.aj(i$2);
      i$2 = ((1 + i$2) | 0);
    }
  }
  if ((resultSize === 1)) {
    return new $ac_I(new Int32Array([(translate.l(0) | 0)]));
  }
  if ((newRows.i >= 0)) {
    var destination = new $ac_I(newRows.i);
    newRows.ac(destination, 0, 2147483647);
    var $x_1 = destination;
  } else {
    var capacity = 0;
    var size = 0;
    var jsElems = null;
    capacity = 0;
    size = 0;
    jsElems = [];
    var it = newRows.cz().m();
    while (it.g()) {
      var elem$3 = it.e();
      var unboxedElem = ((elem$3 === null) ? 0 : elem$3);
      jsElems.push(unboxedElem);
    }
    var $x_1 = new $ac_I(new Int32Array(jsElems));
  }
  var rec = $p_Llex1dx_Wilber$Solver__smawkInner__AI__I__AI__AI($thiz, columns, (e << 1), $x_1);
  $m_scm_ArrayBuffer$();
  var columnMinima = $ct_scm_ArrayBuffer__(new $c_scm_ArrayBuffer());
  columnMinima.aj(translate.l(rec.a[0]));
  var i$3 = 1;
  while ((i$3 < rec.a.length)) {
    var from = rec.a[(((-1) + i$3) | 0)];
    var to = rec.a[i$3];
    var newColumn = (((-1) + (i$3 << 1)) | 0);
    columnMinima.aj(from);
    var r$2 = from;
    while ((r$2 <= to)) {
      if (($p_Llex1dx_Wilber$Solver__g__I__I__D($thiz, (newRows.l(r$2) | 0), columns.a[Math.imul(newColumn, e)]) <= $p_Llex1dx_Wilber$Solver__g__I__I__D($thiz, rows.a[(columnMinima.l(newColumn) | 0)], columns.a[Math.imul(newColumn, e)]))) {
        columnMinima.el(newColumn, translate.l(r$2));
      }
      r$2 = ((1 + r$2) | 0);
    }
    columnMinima.aj(translate.l(to));
    i$3 = ((1 + i$3) | 0);
  }
  if ((columnMinima.i < resultSize)) {
    var from$2 = ($m_sc_ArrayOps$().ec(rec) | 0);
    var newColumn$2 = columnMinima.i;
    columnMinima.aj(translate.l(from$2));
    var r$3 = from$2;
    while ((r$3 < newRows.i)) {
      if (($p_Llex1dx_Wilber$Solver__g__I__I__D($thiz, (newRows.l(r$3) | 0), columns.a[Math.imul(newColumn$2, e)]) <= $p_Llex1dx_Wilber$Solver__g__I__I__D($thiz, rows.a[(columnMinima.l(newColumn$2) | 0)], columns.a[Math.imul(newColumn$2, e)]))) {
        columnMinima.el(newColumn$2, translate.l(r$3));
      }
      r$3 = ((1 + r$3) | 0);
    }
  }
  if ((columnMinima.i >= 0)) {
    var destination$1 = new $ac_I(columnMinima.i);
    columnMinima.ac(destination$1, 0, 2147483647);
    return destination$1;
  } else {
    var capacity$1 = 0;
    var size$1 = 0;
    var jsElems$1 = null;
    capacity$1 = 0;
    size$1 = 0;
    jsElems$1 = [];
    var it$1 = columnMinima.cz().m();
    while (it$1.g()) {
      var elem$7 = it$1.e();
      var unboxedElem$1 = ((elem$7 === null) ? 0 : elem$7);
      jsElems$1.push(unboxedElem$1);
    }
    return new $ac_I(new Int32Array(jsElems$1));
  }
}
/** @constructor */
function $c_Llex1dx_Wilber$Solver(is) {
  this.eC = null;
  this.aG = 0;
  this.co = 0.0;
  this.br = null;
  this.cn = null;
  this.eC = is;
  this.aG = is.cm;
  this.co = 0.0;
  this.br = $m_jl_reflect_Array$().f($d_D.l(), new $ac_I(new Int32Array([((1 + this.aG) | 0)])));
  this.cn = $m_jl_reflect_Array$().f($d_I.l(), new $ac_I(new Int32Array([((1 + this.aG) | 0)])));
}
$p = $c_Llex1dx_Wilber$Solver.prototype = new $h_O();
$p.constructor = $c_Llex1dx_Wilber$Solver;
/** @constructor */
function $h_Llex1dx_Wilber$Solver() {
}
$h_Llex1dx_Wilber$Solver.prototype = $p;
$p.hr = (function(k) {
  matchResult1: {
    var $x_1;
    var x1 = $p_Llex1dx_Wilber$Solver__interpolationSearch__I__T2(this, k);
    if ((x1 !== null)) {
      var $x_1 = (!(!x1.Y));
      break matchResult1;
    }
    throw new $c_s_MatchError(x1);
  }
  if ((!$x_1)) {
    throw new $c_jl_IllegalStateException("wilber interpolation search failed (empty lambda interval)");
  }
  $m_scm_ArrayBuffer$();
  var path = $ct_scm_ArrayBuffer__(new $c_scm_ArrayBuffer());
  var m = this.aG;
  path.aj(m);
  while ((m !== 0)) {
    var prev = this.cn.a[m];
    path.aj(prev);
    m = prev;
  }
  if ((path.i >= 0)) {
    var destination = new $ac_I(path.i);
    path.ac(destination, 0, 2147483647);
    return destination;
  } else {
    var capacity = 0;
    var size = 0;
    var jsElems = null;
    capacity = 0;
    size = 0;
    jsElems = [];
    var it = path.cz().m();
    while (it.g()) {
      var elem$1 = it.e();
      var unboxedElem = ((elem$1 === null) ? 0 : elem$1);
      jsElems.push(unboxedElem);
    }
    return new $ac_I(new Int32Array(jsElems));
  }
});
var $d_Llex1dx_Wilber$Solver = new $TypeData().i($c_Llex1dx_Wilber$Solver, "lex1dx.Wilber$Solver", ({
  cc: 1
}));
/** @constructor */
function $c_RTLong(lo, hi) {
  this.c = 0;
  this.d = 0;
  this.c = lo;
  this.d = hi;
}
$p = $c_RTLong.prototype = new $h_O();
$p.constructor = $c_RTLong;
/** @constructor */
function $h_RTLong() {
}
$h_RTLong.prototype = $p;
$p.p = (function(that) {
  return ((that instanceof $c_RTLong) && ((this.c === that.c) && (this.d === that.d)));
});
$p.x = (function() {
  return (this.c ^ this.d);
});
$p.A = (function() {
  return $m_RTLong$().gv(this.c, this.d);
});
$p.jH = (function() {
  return this.c;
});
$p.jG = (function() {
  return $m_RTLong$().gu(this.c, this.d);
});
$p.jF = (function() {
  return $m_RTLong$().cx(this.c, this.d);
});
$p.jo = (function() {
  return ((this.c << 24) >> 24);
});
$p.jE = (function() {
  return ((this.c << 16) >> 16);
});
$p.jA = (function() {
  return this.c;
});
$p.jC = (function() {
  return this;
});
$p.ju = (function() {
  return $m_RTLong$().gu(this.c, this.d);
});
$p.jr = (function() {
  return $m_RTLong$().cx(this.c, this.d);
});
$p.hq = (function(that) {
  return $m_RTLong$().dt(this.c, this.d, that.c, that.d);
});
$p.jp = (function(that) {
  return $m_RTLong$().dt(this.c, this.d, that.c, that.d);
});
$p.jt = (function(b) {
  return ((this.c === b.c) && (this.d === b.d));
});
$p.jD = (function(b) {
  return (!((this.c === b.c) && (this.d === b.d)));
});
$p.jg = (function(b) {
  var ahi = this.d;
  var bhi = b.d;
  return ((ahi === bhi) ? (((-2147483648) ^ this.c) < ((-2147483648) ^ b.c)) : (ahi < bhi));
});
$p.jh = (function(b) {
  var ahi = this.d;
  var bhi = b.d;
  return ((ahi === bhi) ? (((-2147483648) ^ this.c) <= ((-2147483648) ^ b.c)) : (ahi < bhi));
});
$p.jc = (function(b) {
  var ahi = this.d;
  var bhi = b.d;
  return ((ahi === bhi) ? (((-2147483648) ^ this.c) > ((-2147483648) ^ b.c)) : (ahi > bhi));
});
$p.jd = (function(b) {
  var ahi = this.d;
  var bhi = b.d;
  return ((ahi === bhi) ? (((-2147483648) ^ this.c) >= ((-2147483648) ^ b.c)) : (ahi > bhi));
});
$p.jJ = (function() {
  return new $c_RTLong((~this.c), (~this.d));
});
$p.ja = (function(b) {
  return new $c_RTLong((this.c | b.c), (this.d | b.d));
});
$p.j9 = (function(b) {
  return new $c_RTLong((this.c & b.c), (this.d & b.d));
});
$p.jn = (function(b) {
  return new $c_RTLong((this.c ^ b.c), (this.d ^ b.d));
});
$p.ji = (function(n) {
  var lo = this.c;
  return new $c_RTLong((((32 & n) === 0) ? (lo << n) : 0), (((32 & n) === 0) ? (((((lo >>> 1) | 0) >>> ((31 - n) | 0)) | 0) | (this.d << n)) : (lo << n)));
});
$p.jf = (function(n) {
  var hi = this.d;
  return new $c_RTLong((((32 & n) === 0) ? (((this.c >>> n) | 0) | ((hi << 1) << ((31 - n) | 0))) : ((hi >>> n) | 0)), (((32 & n) === 0) ? ((hi >>> n) | 0) : 0));
});
$p.je = (function(n) {
  var hi = this.d;
  return new $c_RTLong((((32 & n) === 0) ? (((this.c >>> n) | 0) | ((hi << 1) << ((31 - n) | 0))) : (hi >> n)), (((32 & n) === 0) ? (hi >> n) : (hi >> 31)));
});
$p.jI = (function() {
  var lo = this.c;
  var hi = this.d;
  return new $c_RTLong(((-lo) | 0), ((lo !== 0) ? (~hi) : ((-hi) | 0)));
});
$p.jl = (function(b) {
  var alo = this.c;
  var ahi = this.d;
  var bhi = b.d;
  var lo = ((alo + b.c) | 0);
  return new $c_RTLong(lo, ((((-2147483648) ^ lo) < ((-2147483648) ^ alo)) ? ((1 + ((ahi + bhi) | 0)) | 0) : ((ahi + bhi) | 0)));
});
$p.jj = (function(b) {
  var alo = this.c;
  var ahi = this.d;
  var bhi = b.d;
  var lo = ((alo - b.c) | 0);
  return new $c_RTLong(lo, ((((-2147483648) ^ lo) > ((-2147483648) ^ alo)) ? (((-1) + ((ahi - bhi) | 0)) | 0) : ((ahi - bhi) | 0)));
});
$p.jm = (function(b) {
  var alo = this.c;
  var blo = b.c;
  var a0 = (65535 & alo);
  var a1 = ((alo >>> 16) | 0);
  var b0 = (65535 & blo);
  var b1 = ((blo >>> 16) | 0);
  var a0b0 = Math.imul(a0, b0);
  var a1b0 = Math.imul(a1, b0);
  var a0b1 = Math.imul(a0, b1);
  var lo = ((a0b0 + (((a1b0 + a0b1) | 0) << 16)) | 0);
  var c1part = ((((a0b0 >>> 16) | 0) + a0b1) | 0);
  return new $c_RTLong(lo, ((((((((Math.imul(alo, b.d) + Math.imul(this.d, blo)) | 0) + Math.imul(a1, b1)) | 0) + ((c1part >>> 16) | 0)) | 0) + (((((65535 & c1part) + a1b0) | 0) >>> 16) | 0)) | 0));
});
$p.jb = (function(b) {
  var this$1 = $m_RTLong$();
  return new $c_RTLong(this$1.e8(this.c, this.d, b.c, b.d), this$1.C);
});
$p.jk = (function(b) {
  var this$1 = $m_RTLong$();
  return new $c_RTLong(this$1.ff(this.c, this.d, b.c, b.d), this$1.C);
});
function $isArrayOf_RTLong(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.aC)));
}
var $d_RTLong = new $TypeData().i($c_RTLong, "org.scalajs.linker.runtime.RuntimeLong", ({
  aC: 1
}));
function $p_RTLong$__toUnsignedString__I__I__T($thiz, lo, hi) {
  return ((((-2097152) & hi) === 0) ? ("" + ((4.294967296E9 * hi) + (+(lo >>> 0.0)))) : $p_RTLong$__unsignedDivModHelper__I__I__I__I__I__O($thiz, lo, hi, 1000000000, 0, 2));
}
function $p_RTLong$__unsigned_$div__I__I__I__I__I($thiz, alo, ahi, blo, bhi) {
  if ((((-2097152) & ahi) === 0)) {
    if ((((-2097152) & bhi) === 0)) {
      var aDouble = ((4.294967296E9 * ahi) + (+(alo >>> 0.0)));
      var bDouble = ((4.294967296E9 * bhi) + (+(blo >>> 0.0)));
      var rDouble = (aDouble / bDouble);
      $thiz.C = (((rDouble / 4.294967296E9) | 0.0) | 0);
      return ((rDouble | 0.0) | 0);
    } else {
      $thiz.C = 0;
      return 0;
    }
  } else if (((bhi === 0) && ((blo & (((-1) + blo) | 0)) === 0))) {
    var pow = ((31 - (Math.clz32(blo) | 0)) | 0);
    $thiz.C = ((ahi >>> pow) | 0);
    return (((alo >>> pow) | 0) | ((ahi << 1) << ((31 - pow) | 0)));
  } else if (((blo === 0) && ((bhi & (((-1) + bhi) | 0)) === 0))) {
    var pow$2 = ((31 - (Math.clz32(bhi) | 0)) | 0);
    $thiz.C = 0;
    return ((ahi >>> pow$2) | 0);
  } else {
    return ($p_RTLong$__unsignedDivModHelper__I__I__I__I__I__O($thiz, alo, ahi, blo, bhi, 0) | 0);
  }
}
function $p_RTLong$__unsigned_$percent__I__I__I__I__I($thiz, alo, ahi, blo, bhi) {
  if ((((-2097152) & ahi) === 0)) {
    if ((((-2097152) & bhi) === 0)) {
      var aDouble = ((4.294967296E9 * ahi) + (+(alo >>> 0.0)));
      var bDouble = ((4.294967296E9 * bhi) + (+(blo >>> 0.0)));
      var rDouble = (aDouble % bDouble);
      $thiz.C = (((rDouble / 4.294967296E9) | 0.0) | 0);
      return ((rDouble | 0.0) | 0);
    } else {
      $thiz.C = ahi;
      return alo;
    }
  } else if (((bhi === 0) && ((blo & (((-1) + blo) | 0)) === 0))) {
    $thiz.C = 0;
    return (alo & (((-1) + blo) | 0));
  } else if (((blo === 0) && ((bhi & (((-1) + bhi) | 0)) === 0))) {
    $thiz.C = (ahi & (((-1) + bhi) | 0));
    return alo;
  } else {
    return ($p_RTLong$__unsignedDivModHelper__I__I__I__I__I__O($thiz, alo, ahi, blo, bhi, 1) | 0);
  }
}
function $p_RTLong$__unsignedDivModHelper__I__I__I__I__I__O($thiz, alo, ahi, blo, bhi, ask) {
  var shift = ((((bhi !== 0) ? (Math.clz32(bhi) | 0) : ((32 + (Math.clz32(blo) | 0)) | 0)) - ((ahi !== 0) ? (Math.clz32(ahi) | 0) : ((32 + (Math.clz32(alo) | 0)) | 0))) | 0);
  var n = shift;
  var lo = (((32 & n) === 0) ? (blo << n) : 0);
  var hi = (((32 & n) === 0) ? (((((blo >>> 1) | 0) >>> ((31 - n) | 0)) | 0) | (bhi << n)) : (blo << n));
  var bShiftLo = lo;
  var bShiftHi = hi;
  var remLo = alo;
  var remHi = ahi;
  var quotLo = 0;
  var quotHi = 0;
  while (((shift >= 0) && (((-2097152) & remHi) !== 0))) {
    var alo$1 = remLo;
    var ahi$1 = remHi;
    var blo$1 = bShiftLo;
    var bhi$1 = bShiftHi;
    if (((ahi$1 === bhi$1) ? (((-2147483648) ^ alo$1) >= ((-2147483648) ^ blo$1)) : (((-2147483648) ^ ahi$1) >= ((-2147483648) ^ bhi$1)))) {
      var lo$1 = remLo;
      var hi$1 = remHi;
      var lo$2 = bShiftLo;
      var hi$2 = bShiftHi;
      var lo$3 = ((lo$1 - lo$2) | 0);
      var hi$3 = ((((-2147483648) ^ lo$3) > ((-2147483648) ^ lo$1)) ? (((-1) + ((hi$1 - hi$2) | 0)) | 0) : ((hi$1 - hi$2) | 0));
      remLo = lo$3;
      remHi = hi$3;
      if ((shift < 32)) {
        quotLo = (quotLo | (1 << shift));
      } else {
        quotHi = (quotHi | (1 << shift));
      }
    }
    shift = (((-1) + shift) | 0);
    var lo$4 = bShiftLo;
    var hi$4 = bShiftHi;
    var lo$5 = (((lo$4 >>> 1) | 0) | (hi$4 << 31));
    var hi$5 = ((hi$4 >>> 1) | 0);
    bShiftLo = lo$5;
    bShiftHi = hi$5;
  }
  var alo$2 = remLo;
  var ahi$2 = remHi;
  if (((ahi$2 === bhi) ? (((-2147483648) ^ alo$2) >= ((-2147483648) ^ blo)) : (((-2147483648) ^ ahi$2) >= ((-2147483648) ^ bhi)))) {
    var lo$6 = remLo;
    var hi$6 = remHi;
    var remDouble = ((4.294967296E9 * hi$6) + (+(lo$6 >>> 0.0)));
    var bDouble = ((4.294967296E9 * bhi) + (+(blo >>> 0.0)));
    if ((ask !== 1)) {
      var x = (remDouble / bDouble);
      var lo$7 = ((x | 0.0) | 0);
      var hi$7 = (((x / 4.294967296E9) | 0.0) | 0);
      var lo$8 = quotLo;
      var hi$8 = quotHi;
      var lo$9 = ((lo$8 + lo$7) | 0);
      var hi$9 = ((((-2147483648) ^ lo$9) < ((-2147483648) ^ lo$8)) ? ((1 + ((hi$8 + hi$7) | 0)) | 0) : ((hi$8 + hi$7) | 0));
      quotLo = lo$9;
      quotHi = hi$9;
    }
    if ((ask !== 0)) {
      var rem_mod_bDouble = (remDouble % bDouble);
      remLo = ((rem_mod_bDouble | 0.0) | 0);
      remHi = (((rem_mod_bDouble / 4.294967296E9) | 0.0) | 0);
    }
  }
  if ((ask === 0)) {
    $thiz.C = quotHi;
    return quotLo;
  } else if ((ask === 1)) {
    $thiz.C = remHi;
    return remLo;
  } else {
    var lo$10 = quotLo;
    var hi$10 = quotHi;
    var quot = ((4.294967296E9 * hi$10) + (+(lo$10 >>> 0.0)));
    var this$7 = remLo;
    var remStr = ("" + this$7);
    var start = remStr.length;
    return ((("" + quot) + "000000000".substring(start)) + remStr);
  }
}
/** @constructor */
function $c_RTLong$() {
  this.C = 0;
}
$p = $c_RTLong$.prototype = new $h_O();
$p.constructor = $c_RTLong$;
/** @constructor */
function $h_RTLong$() {
}
$h_RTLong$.prototype = $p;
$p.gv = (function(lo, hi) {
  return ((hi === (lo >> 31)) ? ("" + lo) : ((hi < 0) ? ("-" + $p_RTLong$__toUnsignedString__I__I__T(this, ((-lo) | 0), ((lo !== 0) ? (~hi) : ((-hi) | 0)))) : $p_RTLong$__toUnsignedString__I__I__T(this, lo, hi)));
});
$p.cx = (function(lo, hi) {
  return ((hi < 0) ? (-((4.294967296E9 * (+(((lo !== 0) ? (~hi) : ((-hi) | 0)) >>> 0.0))) + (+(((-lo) | 0) >>> 0.0)))) : ((4.294967296E9 * hi) + (+(lo >>> 0.0))));
});
$p.gu = (function(lo, hi) {
  if ((hi < 0)) {
    var abs__lo = ((-lo) | 0);
    var abs__hi = ((lo !== 0) ? (~hi) : ((-hi) | 0));
  } else {
    var abs__lo = lo;
    var abs__hi = hi;
  }
  var compressedAbsLo = (((((-2097152) & abs__hi) === 0) || ((65535 & abs__lo) === 0)) ? abs__lo : (32768 | ((-65536) & abs__lo)));
  var absRes = ((4.294967296E9 * (+(abs__hi >>> 0.0))) + (+(compressedAbsLo >>> 0.0)));
  return Math.fround(((hi < 0) ? (-absRes) : absRes));
});
$p.jx = (function(value) {
  return new $c_RTLong(value, (value >> 31));
});
$p.jw = (function(value) {
  return new $c_RTLong(this.gt(value), this.C);
});
$p.gt = (function(value) {
  if ((value < (-9.223372036854776E18))) {
    this.C = (-2147483648);
    return 0;
  } else if ((value >= 9.223372036854776E18)) {
    this.C = 2147483647;
    return (-1);
  } else {
    var rawLo = ((value | 0.0) | 0);
    var rawHi = (((value / 4.294967296E9) | 0.0) | 0);
    this.C = (((value < 0.0) && (rawLo !== 0)) ? (((-1) + rawHi) | 0) : rawHi);
    return rawLo;
  }
});
$p.dt = (function(alo, ahi, blo, bhi) {
  return ((ahi === bhi) ? ((alo === blo) ? 0 : ((((-2147483648) ^ alo) < ((-2147483648) ^ blo)) ? (-1) : 1)) : ((ahi < bhi) ? (-1) : 1));
});
$p.e8 = (function(alo, ahi, blo, bhi) {
  if (((blo | bhi) === 0)) {
    throw new $c_jl_ArithmeticException("/ by zero");
  }
  if ((ahi === (alo >> 31))) {
    if ((bhi === (blo >> 31))) {
      if (((alo === (-2147483648)) && (blo === (-1)))) {
        this.C = 0;
        return (-2147483648);
      } else {
        var lo = $intDiv(alo, blo);
        this.C = (lo >> 31);
        return lo;
      }
    } else if (((alo === (-2147483648)) && ((blo === (-2147483648)) && (bhi === 0)))) {
      this.C = (-1);
      return (-1);
    } else {
      this.C = 0;
      return 0;
    }
  } else {
    if ((ahi < 0)) {
      var aAbs__lo = ((-alo) | 0);
      var aAbs__hi = ((alo !== 0) ? (~ahi) : ((-ahi) | 0));
    } else {
      var aAbs__lo = alo;
      var aAbs__hi = ahi;
    }
    if ((bhi < 0)) {
      var bAbs__lo = ((-blo) | 0);
      var bAbs__hi = ((blo !== 0) ? (~bhi) : ((-bhi) | 0));
    } else {
      var bAbs__lo = blo;
      var bAbs__hi = bhi;
    }
    var absRLo = $p_RTLong$__unsigned_$div__I__I__I__I__I(this, aAbs__lo, aAbs__hi, bAbs__lo, bAbs__hi);
    if (((ahi ^ bhi) >= 0)) {
      return absRLo;
    } else {
      var hi$2 = this.C;
      this.C = ((absRLo !== 0) ? (~hi$2) : ((-hi$2) | 0));
      return ((-absRLo) | 0);
    }
  }
});
$p.ff = (function(alo, ahi, blo, bhi) {
  if (((blo | bhi) === 0)) {
    throw new $c_jl_ArithmeticException("/ by zero");
  }
  if ((ahi === (alo >> 31))) {
    if ((bhi === (blo >> 31))) {
      if ((blo !== (-1))) {
        var lo = $intMod(alo, blo);
        this.C = (lo >> 31);
        return lo;
      } else {
        this.C = 0;
        return 0;
      }
    } else if (((alo === (-2147483648)) && ((blo === (-2147483648)) && (bhi === 0)))) {
      this.C = 0;
      return 0;
    } else {
      this.C = ahi;
      return alo;
    }
  } else {
    if ((ahi < 0)) {
      var aAbs__lo = ((-alo) | 0);
      var aAbs__hi = ((alo !== 0) ? (~ahi) : ((-ahi) | 0));
    } else {
      var aAbs__lo = alo;
      var aAbs__hi = ahi;
    }
    if ((bhi < 0)) {
      var bAbs__lo = ((-blo) | 0);
      var bAbs__hi = ((blo !== 0) ? (~bhi) : ((-bhi) | 0));
    } else {
      var bAbs__lo = blo;
      var bAbs__hi = bhi;
    }
    var absRLo = $p_RTLong$__unsigned_$percent__I__I__I__I__I(this, aAbs__lo, aAbs__hi, bAbs__lo, bAbs__hi);
    if ((ahi < 0)) {
      var hi$2 = this.C;
      this.C = ((absRLo !== 0) ? (~hi$2) : ((-hi$2) | 0));
      return ((-absRLo) | 0);
    } else {
      return absRLo;
    }
  }
});
var $d_RTLong$ = new $TypeData().i($c_RTLong$, "org.scalajs.linker.runtime.RuntimeLong$", ({
  cd: 1
}));
var $n_RTLong$;
function $m_RTLong$() {
  if ((!$n_RTLong$)) {
    $n_RTLong$ = new $c_RTLong$();
  }
  return $n_RTLong$;
}
/** @constructor */
function $c_s_IArray$package$IArray$() {
}
$p = $c_s_IArray$package$IArray$.prototype = new $h_O();
$p.constructor = $c_s_IArray$package$IArray$;
/** @constructor */
function $h_s_IArray$package$IArray$() {
}
$h_s_IArray$package$IArray$.prototype = $p;
$p.ii = (function(arr) {
  return $m_sc_ArrayOps$().gr(arr);
});
var $d_s_IArray$package$IArray$ = new $TypeData().i($c_s_IArray$package$IArray$, "scala.IArray$package$IArray$", ({
  ch: 1
}));
var $n_s_IArray$package$IArray$;
function $m_s_IArray$package$IArray$() {
  if ((!$n_s_IArray$package$IArray$)) {
    $n_s_IArray$package$IArray$ = new $c_s_IArray$package$IArray$();
  }
  return $n_s_IArray$package$IArray$;
}
/** @constructor */
function $c_s_LowPriorityImplicits2() {
}
$p = $c_s_LowPriorityImplicits2.prototype = new $h_O();
$p.constructor = $c_s_LowPriorityImplicits2;
/** @constructor */
function $h_s_LowPriorityImplicits2() {
}
$h_s_LowPriorityImplicits2.prototype = $p;
function $ps_sc_ArrayOps$__boxed$1__I__O__s_math_Ordering__O(len$1, \u03b4this$2, ord$1) {
  if ((len$1 < 300)) {
    var a = $m_sr_ScalaRunTime$().gb(\u03b4this$2);
    $m_s_util_Sorting$().gF(a, 0, $m_jl_reflect_Array$().X(a), ord$1);
    return a;
  } else {
    if ($d_O.R($objectGetClass(\u03b4this$2).r.Q().r)) {
      var a$2 = $m_ju_Arrays$().gj(\u03b4this$2, len$1, $d_O.r().l());
    } else {
      var dest = new $ac_O(len$1);
      $m_s_Array$().bl(\u03b4this$2, 0, dest, 0, $m_jl_reflect_Array$().X(\u03b4this$2));
      var a$2 = dest;
    }
    $m_ju_Arrays$().fh(a$2, ord$1);
    return $m_s_Array$().hv(a$2, len$1, $m_s_reflect_ClassTag$().e2($objectGetClass(\u03b4this$2).r.Q()));
  }
}
/** @constructor */
function $c_sc_ArrayOps$() {
  this.fx = null;
  $n_sc_ArrayOps$ = this;
  this.fx = new $c_sr_AbstractFunction1_$$Lambda$70e1780b84463d18653aacefee3ab989ac625f28(((x$1$2$2) => $m_sc_ArrayOps$().fx));
}
$p = $c_sc_ArrayOps$.prototype = new $h_O();
$p.constructor = $c_sc_ArrayOps$;
/** @constructor */
function $h_sc_ArrayOps$() {
}
$h_sc_ArrayOps$.prototype = $p;
$p.fa = (function(this$) {
  if (($m_jl_reflect_Array$().X(this$) !== 0)) {
    return $m_sr_ScalaRunTime$().L(this$, 0);
  } else {
    throw $ct_ju_NoSuchElementException__T__(new $c_ju_NoSuchElementException(), "head of empty array");
  }
});
$p.ec = (function(this$) {
  if (($m_jl_reflect_Array$().X(this$) !== 0)) {
    return $m_sr_ScalaRunTime$().L(this$, (((-1) + $m_jl_reflect_Array$().X(this$)) | 0));
  } else {
    throw $ct_ju_NoSuchElementException__T__(new $c_ju_NoSuchElementException(), "last of empty array");
  }
});
$p.iM = (function(this$, from, until) {
  var lo = ((from > 0) ? from : 0);
  var b = $m_jl_reflect_Array$().X(this$);
  var hi = ((until < b) ? until : b);
  if ((hi > lo)) {
    if ((this$ instanceof $ac_O)) {
      return $m_ju_Arrays$().N(this$, lo, hi);
    } else if ((this$ instanceof $ac_I)) {
      return $m_ju_Arrays$().hC(this$, lo, hi);
    } else if ((this$ instanceof $ac_D)) {
      return $m_ju_Arrays$().hA(this$, lo, hi);
    } else if ((this$ instanceof $ac_J)) {
      return $m_ju_Arrays$().hD(this$, lo, hi);
    } else if ((this$ instanceof $ac_F)) {
      return $m_ju_Arrays$().hB(this$, lo, hi);
    } else if ((this$ instanceof $ac_C)) {
      return $m_ju_Arrays$().hz(this$, lo, hi);
    } else if ((this$ instanceof $ac_B)) {
      return $m_ju_Arrays$().hy(this$, lo, hi);
    } else if ((this$ instanceof $ac_S)) {
      return $m_ju_Arrays$().hE(this$, lo, hi);
    } else if ((this$ instanceof $ac_Z)) {
      return $m_ju_Arrays$().hF(this$, lo, hi);
    } else {
      throw new $c_s_MatchError(this$);
    }
  } else {
    return $m_s_reflect_ClassTag$().e2($objectGetClass(this$).r.Q()).ab(0);
  }
});
$p.hO = (function(this$, n) {
  return $m_sc_ArrayOps$().iM(this$, n, $m_jl_reflect_Array$().X(this$));
});
$p.gr = (function(this$) {
  if ((this$ instanceof $ac_O)) {
    return $ct_sc_ArrayOps$ArrayIterator__O__(new $c_sc_ArrayOps$ArrayIterator(), this$);
  } else if ((this$ instanceof $ac_I)) {
    return new $c_sc_ArrayOps$ArrayIterator$mcI$sp(this$);
  } else if ((this$ instanceof $ac_D)) {
    return new $c_sc_ArrayOps$ArrayIterator$mcD$sp(this$);
  } else if ((this$ instanceof $ac_J)) {
    return new $c_sc_ArrayOps$ArrayIterator$mcJ$sp(this$);
  } else if ((this$ instanceof $ac_F)) {
    return new $c_sc_ArrayOps$ArrayIterator$mcF$sp(this$);
  } else if ((this$ instanceof $ac_C)) {
    return new $c_sc_ArrayOps$ArrayIterator$mcC$sp(this$);
  } else if ((this$ instanceof $ac_B)) {
    return new $c_sc_ArrayOps$ArrayIterator$mcB$sp(this$);
  } else if ((this$ instanceof $ac_S)) {
    return new $c_sc_ArrayOps$ArrayIterator$mcS$sp(this$);
  } else if ((this$ instanceof $ac_Z)) {
    return new $c_sc_ArrayOps$ArrayIterator$mcZ$sp(this$);
  } else if ($isArrayOf_jl_Void(this$, 1)) {
    return new $c_sc_ArrayOps$ArrayIterator$mcV$sp(this$);
  } else if ((this$ === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  } else {
    throw new $c_s_MatchError(this$);
  }
});
$p.j0 = (function(this$, ord) {
  var len = $m_jl_reflect_Array$().X(this$);
  if ((len <= 1)) {
    return $m_sr_ScalaRunTime$().gb(this$);
  } else if ((this$ instanceof $ac_O)) {
    var a = $m_ju_Arrays$().I(this$, len);
    $m_ju_Arrays$().fh(a, ord);
    return a;
  } else if ((this$ instanceof $ac_I)) {
    if ((ord === $m_s_math_Ordering$Int$())) {
      var a$2 = $m_ju_Arrays$().dn(this$, len);
      $m_ju_Arrays$().iU(a$2);
      return a$2;
    } else {
      return $ps_sc_ArrayOps$__boxed$1__I__O__s_math_Ordering__O(len, this$, ord);
    }
  } else if ((this$ instanceof $ac_J)) {
    if ((ord === $m_s_math_Ordering$Long$())) {
      var a$3 = $m_ju_Arrays$().gg(this$, len);
      $m_ju_Arrays$().iW(a$3);
      return a$3;
    } else {
      return $ps_sc_ArrayOps$__boxed$1__I__O__s_math_Ordering__O(len, this$, ord);
    }
  } else if ((this$ instanceof $ac_C)) {
    if ((ord === $m_s_math_Ordering$Char$())) {
      var a$4 = $m_ju_Arrays$().gf(this$, len);
      $m_ju_Arrays$().iS(a$4);
      return a$4;
    } else {
      return $ps_sc_ArrayOps$__boxed$1__I__O__s_math_Ordering__O(len, this$, ord);
    }
  } else if ((this$ instanceof $ac_B)) {
    if ((ord === $m_s_math_Ordering$Byte$())) {
      var a$5 = $m_ju_Arrays$().ge(this$, len);
      $m_ju_Arrays$().iQ(a$5);
      return a$5;
    } else {
      return $ps_sc_ArrayOps$__boxed$1__I__O__s_math_Ordering__O(len, this$, ord);
    }
  } else if ((this$ instanceof $ac_S)) {
    if ((ord === $m_s_math_Ordering$Short$())) {
      var a$6 = $m_ju_Arrays$().gh(this$, len);
      $m_ju_Arrays$().iY(a$6);
      return a$6;
    } else {
      return $ps_sc_ArrayOps$__boxed$1__I__O__s_math_Ordering__O(len, this$, ord);
    }
  } else if ((this$ instanceof $ac_Z)) {
    if ((ord === $m_s_math_Ordering$Boolean$())) {
      var a$7 = $m_ju_Arrays$().gi(this$, len);
      $m_s_util_Sorting$().gF(a$7, 0, a$7.a.length, $m_s_math_Ordering$Boolean$());
      return a$7;
    } else {
      return $ps_sc_ArrayOps$__boxed$1__I__O__s_math_Ordering__O(len, this$, ord);
    }
  } else {
    return $ps_sc_ArrayOps$__boxed$1__I__O__s_math_Ordering__O(len, this$, ord);
  }
});
$p.hJ = (function(this$) {
  return $m_sc_ArrayOps$().hK(this$, new $c_sr_AbstractFunction1_$$Lambda$70e1780b84463d18653aacefee3ab989ac625f28(((x$2$2) => x$2$2)));
});
$p.hK = (function(this$, f) {
  var evidence$1 = $m_s_reflect_ClassTag$().e2($objectGetClass(this$).r.Q());
  var capacity = 0;
  var size = 0;
  var jsElems = null;
  var elementClass = evidence$1.a8();
  capacity = 0;
  size = 0;
  var isCharArrayBuilder = (elementClass === $d_C.l());
  jsElems = [];
  var xs = new $c_sc_Iterator$$anon$8($m_sc_ArrayOps$().gr(this$), f);
  while (xs.g()) {
    var elem = xs.e();
    var unboxedElem = (isCharArrayBuilder ? $uC(elem) : ((elem === null) ? elementClass.r.z : elem));
    jsElems.push(unboxedElem);
  }
  var elemRuntimeClass = ((elementClass === $d_V.l()) ? $d_jl_Void.l() : (((elementClass === $d_sr_Null$.l()) || (elementClass === $d_sr_Nothing$.l())) ? $d_O.l() : elementClass));
  return elemRuntimeClass.r.r().w(jsElems);
});
$p.fb = (function(this$) {
  return new $c_sci_Range$Exclusive(0, $m_jl_reflect_Array$().X(this$), 1);
});
var $d_sc_ArrayOps$ = new $TypeData().i($c_sc_ArrayOps$, "scala.collection.ArrayOps$", ({
  cs: 1
}));
var $n_sc_ArrayOps$;
function $m_sc_ArrayOps$() {
  if ((!$n_sc_ArrayOps$)) {
    $n_sc_ArrayOps$ = new $c_sc_ArrayOps$();
  }
  return $n_sc_ArrayOps$;
}
/** @constructor */
function $c_sc_ArrayOps$WithFilter(p, xs) {
  this.fz = null;
  this.eN = null;
  this.fz = p;
  this.eN = xs;
}
$p = $c_sc_ArrayOps$WithFilter.prototype = new $h_O();
$p.constructor = $c_sc_ArrayOps$WithFilter;
/** @constructor */
function $h_sc_ArrayOps$WithFilter() {
}
$h_sc_ArrayOps$WithFilter.prototype = $p;
var $d_sc_ArrayOps$WithFilter = new $TypeData().i($c_sc_ArrayOps$WithFilter, "scala.collection.ArrayOps$WithFilter", ({
  cC: 1
}));
function $f_sc_IterableOnceOps__foreach__F1__V($thiz, f) {
  var it = $thiz.m();
  while (it.g()) {
    f.z(it.e());
  }
}
function $f_sc_IterableOnceOps__forall__F1__Z($thiz, p) {
  var res = true;
  var it = $thiz.m();
  while ((res && it.g())) {
    res = (!(!p.z(it.e())));
  }
  return res;
}
function $f_sc_IterableOnceOps__foldLeft__O__F2__O($thiz, z, op) {
  if ($is_sc_IndexedSeq($thiz)) {
    return $p_sc_IterableOnceOps__loop$1__I__I__O__F2__sc_IndexedSeq__O($thiz, 0, $thiz.h(), z, op, $thiz);
  } else {
    var result = z;
    var it = $thiz.m();
    while (it.g()) {
      result = op.cv(result, it.e());
    }
    return result;
  }
}
function $f_sc_IterableOnceOps__reduceLeft__F2__O($thiz, op) {
  if ($is_sc_IndexedSeq($thiz)) {
    if (($thiz.h() > 0)) {
      var z = $thiz.l(0);
      return $p_sc_IterableOnceOps__loop$1__I__I__O__F2__sc_IndexedSeq__O($thiz, 1, $thiz.h(), z, op, $thiz);
    }
  }
  if (($thiz.E() === 0)) {
    throw new $c_jl_UnsupportedOperationException("empty.reduceLeft");
  }
  var it = $thiz.m();
  if (it.g()) {
    var acc = it.e();
    while (it.g()) {
      acc = op.cv(acc, it.e());
    }
    return acc;
  } else {
    throw new $c_jl_UnsupportedOperationException("empty.reduceLeft");
  }
}
function $f_sc_IterableOnceOps__copyToArray__O__I__I__I($thiz, xs, start, len) {
  var it = $thiz.m();
  var i = start;
  var y = (($m_jl_reflect_Array$().X(xs) - start) | 0);
  var end = ((start + ((len < y) ? len : y)) | 0);
  while (((i < end) && it.g())) {
    $m_sr_ScalaRunTime$().aR(xs, i, it.e());
    i = ((1 + i) | 0);
  }
  return ((i - start) | 0);
}
function $f_sc_IterableOnceOps__sum__s_math_Numeric__O($thiz, num) {
  switch ($thiz.E()) {
    case (-1): {
      return $thiz.dp(0, new $c_sr_AbstractFunction2_$$Lambda$286cbfc6187197affcadc8465aaec93d6b7d20dc(((x$2$2, y$2$2) => $f_s_math_Numeric$IntIsIntegral__plus__I__I__I(num, (x$2$2 | 0), (y$2$2 | 0)))));
      break;
    }
    case 0: {
      return 0;
      break;
    }
    default: {
      return $thiz.fe(new $c_sr_AbstractFunction2_$$Lambda$286cbfc6187197affcadc8465aaec93d6b7d20dc(((x$2$2$1, y$2$2$1) => $f_s_math_Numeric$IntIsIntegral__plus__I__I__I(num, (x$2$2$1 | 0), (y$2$2$1 | 0)))));
    }
  }
}
function $f_sc_IterableOnceOps__mkString__T__T__T__T($thiz, start, sep, end) {
  return (($thiz.E() === 0) ? (("" + start) + end) : $thiz.dl($ct_scm_StringBuilder__(new $c_scm_StringBuilder()), start, sep, end).aB.F);
}
function $f_sc_IterableOnceOps__addString__scm_StringBuilder__T__T__T__scm_StringBuilder($thiz, b, start, sep, end) {
  var jsb = b.aB;
  if ((start.length !== 0)) {
    jsb.F = (("" + jsb.F) + start);
  }
  var it = $thiz.m();
  if (it.g()) {
    var obj = it.e();
    jsb.F = (("" + jsb.F) + obj);
    while (it.g()) {
      jsb.F = (("" + jsb.F) + sep);
      var obj$1 = it.e();
      jsb.F = (("" + jsb.F) + obj$1);
    }
  }
  if ((end.length !== 0)) {
    jsb.F = (("" + jsb.F) + end);
  }
  return b;
}
function $p_sc_IterableOnceOps__loop$1__I__I__O__F2__sc_IndexedSeq__O($thiz, at, end, acc, op$1, seq$1) {
  while (true) {
    if ((at === end)) {
      return acc;
    } else {
      var temp$at = ((1 + at) | 0);
      var temp$acc = op$1.cv(acc, seq$1.l(at));
      at = temp$at;
      acc = temp$acc;
    }
  }
}
/** @constructor */
function $c_sc_Iterator$ConcatIteratorCell(head, tail) {
  this.fF = null;
  this.cR = null;
  this.fF = head;
  this.cR = tail;
}
$p = $c_sc_Iterator$ConcatIteratorCell.prototype = new $h_O();
$p.constructor = $c_sc_Iterator$ConcatIteratorCell;
/** @constructor */
function $h_sc_Iterator$ConcatIteratorCell() {
}
$h_sc_Iterator$ConcatIteratorCell.prototype = $p;
$p.id = (function() {
  return this.fF.f4().m();
});
var $d_sc_Iterator$ConcatIteratorCell = new $TypeData().i($c_sc_Iterator$ConcatIteratorCell, "scala.collection.Iterator$ConcatIteratorCell", ({
  cO: 1
}));
/** @constructor */
function $c_scg_CommonErrors$() {
}
$p = $c_scg_CommonErrors$.prototype = new $h_O();
$p.constructor = $c_scg_CommonErrors$;
/** @constructor */
function $h_scg_CommonErrors$() {
}
$h_scg_CommonErrors$.prototype = $p;
$p.bm = (function(index, max) {
  return $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), (((index + " is out of bounds (min 0, max ") + max) + ")"));
});
var $d_scg_CommonErrors$ = new $TypeData().i($c_scg_CommonErrors$, "scala.collection.generic.CommonErrors$", ({
  cW: 1
}));
var $n_scg_CommonErrors$;
function $m_scg_CommonErrors$() {
  if ((!$n_scg_CommonErrors$)) {
    $n_scg_CommonErrors$ = new $c_scg_CommonErrors$();
  }
  return $n_scg_CommonErrors$;
}
/** @constructor */
function $c_sci_VectorStatics$() {
  this.eW = null;
  this.gQ = null;
  this.gR = null;
  this.gS = null;
  this.gT = null;
  this.gU = null;
  $n_sci_VectorStatics$ = this;
  this.eW = new $ac_O(0);
  this.gQ = new ($d_O.r().r().C)(0);
  this.gR = new ($d_O.r().r().r().C)(0);
  this.gS = new ($d_O.r().r().r().r().C)(0);
  this.gT = new ($d_O.r().r().r().r().r().C)(0);
  this.gU = new ($d_O.r().r().r().r().r().r().C)(0);
}
$p = $c_sci_VectorStatics$.prototype = new $h_O();
$p.constructor = $c_sci_VectorStatics$;
/** @constructor */
function $h_sci_VectorStatics$() {
}
$h_sci_VectorStatics$.prototype = $p;
$p.b2 = (function(elem, a) {
  var ac = $objectGetClass(a).r.Q().r.U(((1 + a.a.length) | 0));
  var length$1 = a.a.length;
  a.j(0, ac, 1, length$1);
  ac.a[0] = elem;
  return ac;
});
$p.f9 = (function(level, a, f) {
  var i = 0;
  var len = a.a.length;
  if ((level === 0)) {
    while ((i < len)) {
      f.z(a.a[i]);
      i = ((1 + i) | 0);
    }
  } else {
    var l = (((-1) + level) | 0);
    while ((i < len)) {
      this.f9(l, a.a[i], f);
      i = ((1 + i) | 0);
    }
  }
});
var $d_sci_VectorStatics$ = new $TypeData().i($c_sci_VectorStatics$, "scala.collection.immutable.VectorStatics$", ({
  dg: 1
}));
var $n_sci_VectorStatics$;
function $m_sci_VectorStatics$() {
  if ((!$n_sci_VectorStatics$)) {
    $n_sci_VectorStatics$ = new $c_sci_VectorStatics$();
  }
  return $n_sci_VectorStatics$;
}
/** @constructor */
function $c_scm_HashSet$Node(_key, _hash, _next) {
  this.cu = null;
  this.bi = 0;
  this.a7 = null;
  this.cu = _key;
  this.bi = _hash;
  this.a7 = _next;
}
$p = $c_scm_HashSet$Node.prototype = new $h_O();
$p.constructor = $c_scm_HashSet$Node;
/** @constructor */
function $h_scm_HashSet$Node() {
}
$h_scm_HashSet$Node.prototype = $p;
$p.i4 = (function(k, h) {
  var _$this = this;
  while (true) {
    if (((h === _$this.bi) && $m_sr_BoxesRunTime$().al(k, _$this.cu))) {
      return _$this;
    } else if (((_$this.a7 === null) || (_$this.bi > h))) {
      return null;
    } else {
      _$this = _$this.a7;
    }
  }
});
$p.A = (function() {
  return ((((("Node(" + this.cu) + ", ") + this.bi) + ") -> ") + this.a7);
});
var $d_scm_HashSet$Node = new $TypeData().i($c_scm_HashSet$Node, "scala.collection.mutable.HashSet$Node", ({
  dq: 1
}));
/** @constructor */
function $c_scm_MutationTracker$() {
}
$p = $c_scm_MutationTracker$.prototype = new $h_O();
$p.constructor = $c_scm_MutationTracker$;
/** @constructor */
function $h_scm_MutationTracker$() {
}
$h_scm_MutationTracker$.prototype = $p;
$p.ho = (function(expectedCount, actualCount, message) {
  if ((actualCount !== expectedCount)) {
    throw new $c_ju_ConcurrentModificationException(message);
  }
});
var $d_scm_MutationTracker$ = new $TypeData().i($c_scm_MutationTracker$, "scala.collection.mutable.MutationTracker$", ({
  ds: 1
}));
var $n_scm_MutationTracker$;
function $m_scm_MutationTracker$() {
  if ((!$n_scm_MutationTracker$)) {
    $n_scm_MutationTracker$ = new $c_scm_MutationTracker$();
  }
  return $n_scm_MutationTracker$;
}
/** @constructor */
function $c_sr_BoxesRunTime$() {
}
$p = $c_sr_BoxesRunTime$.prototype = new $h_O();
$p.constructor = $c_sr_BoxesRunTime$;
/** @constructor */
function $h_sr_BoxesRunTime$() {
}
$h_sr_BoxesRunTime$.prototype = $p;
$p.al = (function(x, y) {
  return ((x === y) || ($is_jl_Number(x) ? this.hZ(x, y) : ((x instanceof $Char) ? this.hX(x, y) : ((x === null) ? (y === null) : $dp_equals__O__Z(x, y)))));
});
$p.hZ = (function(xn, y) {
  if ($is_jl_Number(y)) {
    return this.hY(xn, y);
  } else if ((y instanceof $Char)) {
    if (((typeof xn) === "number")) {
      return ((+xn) === y.c);
    } else if ((xn instanceof $c_RTLong)) {
      var t = $uJ(xn);
      var lo = t.c;
      var hi = t.d;
      var value = y.c;
      var hi$1 = (value >> 31);
      return ((lo === value) && (hi === hi$1));
    } else {
      return ((xn === null) ? (y === null) : $dp_equals__O__Z(xn, y));
    }
  } else {
    return ((xn === null) ? (y === null) : $dp_equals__O__Z(xn, y));
  }
});
$p.hY = (function(xn, yn) {
  if (((typeof xn) === "number")) {
    var x2 = (+xn);
    if (((typeof yn) === "number")) {
      return (x2 === (+yn));
    } else if ((yn instanceof $c_RTLong)) {
      var t = $uJ(yn);
      return (x2 === $m_RTLong$().cx(t.c, t.d));
    } else {
      return (false && yn.p(x2));
    }
  } else if ((xn instanceof $c_RTLong)) {
    var t$1 = $uJ(xn);
    var lo$1 = t$1.c;
    var hi$1 = t$1.d;
    if ((yn instanceof $c_RTLong)) {
      var t$2 = $uJ(yn);
      var lo$2 = t$2.c;
      var hi$2 = t$2.d;
      return ((lo$1 === lo$2) && (hi$1 === hi$2));
    } else if (((typeof yn) === "number")) {
      var x3$3 = (+yn);
      return ($m_RTLong$().cx(lo$1, hi$1) === x3$3);
    } else {
      return (false && yn.p(new $c_RTLong(lo$1, hi$1)));
    }
  } else {
    return ((xn === null) ? (yn === null) : $dp_equals__O__Z(xn, yn));
  }
});
$p.hX = (function(xc, y) {
  if ((y instanceof $Char)) {
    return (xc.c === y.c);
  } else if ($is_jl_Number(y)) {
    if (((typeof y) === "number")) {
      return ((+y) === xc.c);
    } else if ((y instanceof $c_RTLong)) {
      var t = $uJ(y);
      var lo = t.c;
      var hi = t.d;
      var value = xc.c;
      var hi$1 = (value >> 31);
      return ((lo === value) && (hi === hi$1));
    } else {
      return ((y === null) ? (xc === null) : $dp_equals__O__Z(y, xc));
    }
  } else {
    return ((xc === null) && (y === null));
  }
});
var $d_sr_BoxesRunTime$ = new $TypeData().i($c_sr_BoxesRunTime$, "scala.runtime.BoxesRunTime$", ({
  eg: 1
}));
var $n_sr_BoxesRunTime$;
function $m_sr_BoxesRunTime$() {
  if ((!$n_sr_BoxesRunTime$)) {
    $n_sr_BoxesRunTime$ = new $c_sr_BoxesRunTime$();
  }
  return $n_sr_BoxesRunTime$;
}
var $d_sr_Null$ = new $TypeData().i(0, "scala.runtime.Null$", ({
  ej: 1
}));
/** @constructor */
function $c_sr_ScalaRunTime$() {
}
$p = $c_sr_ScalaRunTime$.prototype = new $h_O();
$p.constructor = $c_sr_ScalaRunTime$;
/** @constructor */
function $h_sr_ScalaRunTime$() {
}
$h_sr_ScalaRunTime$.prototype = $p;
$p.L = (function(xs, idx) {
  if ((xs instanceof $ac_O)) {
    return xs.a[idx];
  } else if ((xs instanceof $ac_I)) {
    return xs.a[idx];
  } else if ((xs instanceof $ac_D)) {
    return xs.a[idx];
  } else if ((xs instanceof $ac_J)) {
    return xs.a[idx];
  } else if ((xs instanceof $ac_F)) {
    return xs.a[idx];
  } else if ((xs instanceof $ac_C)) {
    return $bC(xs.a[idx]);
  } else if ((xs instanceof $ac_B)) {
    return xs.a[idx];
  } else if ((xs instanceof $ac_S)) {
    return xs.a[idx];
  } else if ((xs instanceof $ac_Z)) {
    return xs.a[idx];
  } else if ((xs === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  } else {
    throw new $c_s_MatchError(xs);
  }
});
$p.aR = (function(xs, idx, value) {
  if ((xs instanceof $ac_O)) {
    xs.a[idx] = value;
  } else if ((xs instanceof $ac_I)) {
    xs.a[idx] = (value | 0);
  } else if ((xs instanceof $ac_D)) {
    xs.a[idx] = (+value);
  } else if ((xs instanceof $ac_J)) {
    xs.a[idx] = $uJ(value);
  } else if ((xs instanceof $ac_F)) {
    xs.a[idx] = Math.fround(value);
  } else if ((xs instanceof $ac_C)) {
    xs.a[idx] = $uC(value);
  } else if ((xs instanceof $ac_B)) {
    xs.a[idx] = (value | 0);
  } else if ((xs instanceof $ac_S)) {
    xs.a[idx] = (value | 0);
  } else if ((xs instanceof $ac_Z)) {
    xs.a[idx] = (!(!value));
  } else if ((xs === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  } else {
    throw new $c_s_MatchError(xs);
  }
});
$p.gb = (function(xs) {
  if ((xs instanceof $ac_O)) {
    return xs.O();
  } else if ((xs instanceof $ac_I)) {
    return xs.O();
  } else if ((xs instanceof $ac_D)) {
    return xs.O();
  } else if ((xs instanceof $ac_J)) {
    return xs.O();
  } else if ((xs instanceof $ac_F)) {
    return xs.O();
  } else if ((xs instanceof $ac_C)) {
    return xs.O();
  } else if ((xs instanceof $ac_B)) {
    return xs.O();
  } else if ((xs instanceof $ac_S)) {
    return xs.O();
  } else if ((xs instanceof $ac_Z)) {
    return xs.O();
  } else if ((xs === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  } else {
    throw new $c_s_MatchError(xs);
  }
});
$p.cc = (function(x) {
  return $f_sc_IterableOnceOps__mkString__T__T__T__T(x.av(), (x.af() + "("), ",", ")");
});
$p.em = (function(xs) {
  return ((xs === null) ? null : ((xs.a.length === 0) ? $p_sci_ArraySeq$__emptyImpl__sci_ArraySeq$ofRef($m_sci_ArraySeq$()) : new $c_sci_ArraySeq$ofRef(xs)));
});
$p.fj = (function(xs) {
  return ((xs !== null) ? new $c_sci_ArraySeq$ofInt(xs) : null);
});
$p.j6 = (function(xs) {
  return ((xs !== null) ? new $c_sci_ArraySeq$ofDouble(xs) : null);
});
var $d_sr_ScalaRunTime$ = new $TypeData().i($c_sr_ScalaRunTime$, "scala.runtime.ScalaRunTime$", ({
  el: 1
}));
var $n_sr_ScalaRunTime$;
function $m_sr_ScalaRunTime$() {
  if ((!$n_sr_ScalaRunTime$)) {
    $n_sr_ScalaRunTime$ = new $c_sr_ScalaRunTime$();
  }
  return $n_sr_ScalaRunTime$;
}
/** @constructor */
function $c_sr_Statics$() {
}
$p = $c_sr_Statics$.prototype = new $h_O();
$p.constructor = $c_sr_Statics$;
/** @constructor */
function $h_sr_Statics$() {
}
$h_sr_Statics$.prototype = $p;
$p.b = (function(hash, data) {
  var h = this.ed(hash, data);
  var i = h;
  h = ((i << 13) | ((i >>> 19) | 0));
  return (((-430675100) + Math.imul(5, h)) | 0);
});
$p.ed = (function(hash, data) {
  var k = data;
  k = Math.imul((-862048943), k);
  var i = k;
  k = ((i << 15) | ((i >>> 17) | 0));
  k = Math.imul(461845907, k);
  return (hash ^ k);
});
$p.o = (function(hash, length) {
  return this.hm((hash ^ length));
});
$p.hm = (function(h0) {
  var h = h0;
  h = (h ^ ((h >>> 16) | 0));
  h = Math.imul((-2048144789), h);
  h = (h ^ ((h >>> 13) | 0));
  h = Math.imul((-1028477387), h);
  h = (h ^ ((h >>> 16) | 0));
  return h;
});
$p.cw = (function(lv) {
  var lo = lv.c;
  var hi = lv.d;
  return ((hi === (lo >> 31)) ? lo : (lo ^ hi));
});
$p.ak = (function(dv) {
  var iv = $doubleToInt(dv);
  if ((iv === dv)) {
    return iv;
  } else {
    var this$1 = $m_RTLong$();
    var lo = this$1.gt(dv);
    var hi = this$1.C;
    return (($m_RTLong$().cx(lo, hi) === dv) ? (lo ^ hi) : $m_jl_FloatingPointBits$().fd(dv));
  }
});
$p.H = (function(x) {
  if ((x === null)) {
    return 0;
  } else if (((typeof x) === "number")) {
    return this.ak((+x));
  } else if ((x instanceof $c_RTLong)) {
    var t = $uJ(x);
    return this.cw(new $c_RTLong(t.c, t.d));
  } else {
    return $dp_hashCode__I(x);
  }
});
$p.eb = (function(n) {
  throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), ("" + n));
});
var $d_sr_Statics$ = new $TypeData().i($c_sr_Statics$, "scala.runtime.Statics$", ({
  en: 1
}));
var $n_sr_Statics$;
function $m_sr_Statics$() {
  if ((!$n_sr_Statics$)) {
    $n_sr_Statics$ = new $c_sr_Statics$();
  }
  return $n_sr_Statics$;
}
/** @constructor */
function $c_sjs_js_special_package$() {
}
$p = $c_sjs_js_special_package$.prototype = new $h_O();
$p.constructor = $c_sjs_js_special_package$;
/** @constructor */
function $h_sjs_js_special_package$() {
}
$h_sjs_js_special_package$.prototype = $p;
$p.ee = (function(properties) {
  var result = ({});
  properties.dq(new $c_sr_AbstractFunction1_$$Lambda$70e1780b84463d18653aacefee3ab989ac625f28(((pair$2$2) => {
    result[pair$2$2.Y] = pair$2$2.a0;
  })));
  return result;
});
var $d_sjs_js_special_package$ = new $TypeData().i($c_sjs_js_special_package$, "scala.scalajs.js.special.package$", ({
  er: 1
}));
var $n_sjs_js_special_package$;
function $m_sjs_js_special_package$() {
  if ((!$n_sjs_js_special_package$)) {
    $n_sjs_js_special_package$ = new $c_sjs_js_special_package$();
  }
  return $n_sjs_js_special_package$;
}
/** @constructor */
function $c_sjsr_Compat$() {
}
$p = $c_sjsr_Compat$.prototype = new $h_O();
$p.constructor = $c_sjsr_Compat$;
/** @constructor */
function $h_sjsr_Compat$() {
}
$h_sjsr_Compat$.prototype = $p;
$p.ej = (function(seq) {
  if (false) {
    return seq.j8;
  } else {
    var result = [];
    seq.dq(new $c_sr_AbstractFunction1_$$Lambda$70e1780b84463d18653aacefee3ab989ac625f28(((x$2$2) => (result.push(x$2$2) | 0))));
    return result;
  }
});
var $d_sjsr_Compat$ = new $TypeData().i($c_sjsr_Compat$, "scala.scalajs.runtime.Compat$", ({
  eu: 1
}));
var $n_sjsr_Compat$;
function $m_sjsr_Compat$() {
  if ((!$n_sjsr_Compat$)) {
    $n_sjsr_Compat$ = new $c_sjsr_Compat$();
  }
  return $n_sjsr_Compat$;
}
/** @constructor */
function $c_s_util_Sorting$() {
}
$p = $c_s_util_Sorting$.prototype = new $h_O();
$p.constructor = $c_s_util_Sorting$;
/** @constructor */
function $h_s_util_Sorting$() {
}
$h_s_util_Sorting$.prototype = $p;
$p.T = (function(a, i0, iN, ord) {
  var n = ((iN - i0) | 0);
  if ((n < 2)) {
    return (void 0);
  }
  if ((ord.S($m_sr_ScalaRunTime$().L(a, i0), $m_sr_ScalaRunTime$().L(a, ((1 + i0) | 0))) > 0)) {
    var temp = $m_sr_ScalaRunTime$().L(a, i0);
    $m_sr_ScalaRunTime$().aR(a, i0, $m_sr_ScalaRunTime$().L(a, ((1 + i0) | 0)));
    $m_sr_ScalaRunTime$().aR(a, ((1 + i0) | 0), temp);
  }
  var m = 2;
  while ((m < n)) {
    var next = $m_sr_ScalaRunTime$().L(a, ((i0 + m) | 0));
    if ((ord.S(next, $m_sr_ScalaRunTime$().L(a, (((-1) + ((i0 + m) | 0)) | 0))) < 0)) {
      var iA = i0;
      var iB = (((-1) + ((i0 + m) | 0)) | 0);
      while ((((iB - iA) | 0) > 1)) {
        var ix = ((((iA + iB) | 0) >>> 1) | 0);
        if ((ord.S(next, $m_sr_ScalaRunTime$().L(a, ix)) < 0)) {
          iB = ix;
        } else {
          iA = ix;
        }
      }
      var ix$2 = ((iA + ((ord.S(next, $m_sr_ScalaRunTime$().L(a, iA)) < 0) ? 0 : 1)) | 0);
      var i = ((i0 + m) | 0);
      while ((i > ix$2)) {
        $m_sr_ScalaRunTime$().aR(a, i, $m_sr_ScalaRunTime$().L(a, (((-1) + i) | 0)));
        i = (((-1) + i) | 0);
      }
      $m_sr_ScalaRunTime$().aR(a, ix$2, next);
    }
    m = ((1 + m) | 0);
  }
});
$p.B = (function(a, i0, iN, ord, scratch, evidence$2) {
  if ((((iN - i0) | 0) < 32)) {
    this.T(a, i0, iN, ord);
  } else {
    var iK = ((((i0 + iN) | 0) >>> 1) | 0);
    var sc = ((scratch === null) ? evidence$2.ab(((iK - i0) | 0)) : scratch);
    this.B(a, i0, iK, ord, sc, evidence$2);
    this.B(a, iK, iN, ord, sc, evidence$2);
    this.U(a, i0, iK, iN, ord, sc);
  }
});
$p.U = (function(a, i0, iK, iN, ord, scratch) {
  if ((ord.S($m_sr_ScalaRunTime$().L(a, (((-1) + iK) | 0)), $m_sr_ScalaRunTime$().L(a, iK)) > 0)) {
    var i = i0;
    var jN = ((iK - i0) | 0);
    var j = 0;
    while ((i < iK)) {
      $m_sr_ScalaRunTime$().aR(scratch, j, $m_sr_ScalaRunTime$().L(a, i));
      i = ((1 + i) | 0);
      j = ((1 + j) | 0);
    }
    var k = i0;
    j = 0;
    while (((i < iN) && (j < jN))) {
      if ((ord.S($m_sr_ScalaRunTime$().L(a, i), $m_sr_ScalaRunTime$().L(scratch, j)) < 0)) {
        $m_sr_ScalaRunTime$().aR(a, k, $m_sr_ScalaRunTime$().L(a, i));
        i = ((1 + i) | 0);
      } else {
        $m_sr_ScalaRunTime$().aR(a, k, $m_sr_ScalaRunTime$().L(scratch, j));
        j = ((1 + j) | 0);
      }
      k = ((1 + k) | 0);
    }
    while ((j < jN)) {
      $m_sr_ScalaRunTime$().aR(a, k, $m_sr_ScalaRunTime$().L(scratch, j));
      j = ((1 + j) | 0);
      k = ((1 + k) | 0);
    }
  }
});
$p.iL = (function(a, from, until) {
  var i = from;
  var n = 0;
  while ((i < until)) {
    if ((!a.a[i])) {
      n = ((1 + n) | 0);
    }
    i = ((1 + i) | 0);
  }
  i = 0;
  while ((i < n)) {
    a.a[((from + i) | 0)] = false;
    i = ((1 + i) | 0);
  }
  while ((((from + i) | 0) < until)) {
    a.a[((from + i) | 0)] = true;
    i = ((1 + i) | 0);
  }
});
$p.gF = (function(a, from, until, evidence$4) {
  if ((a instanceof $ac_O)) {
    if ((($m_jl_reflect_Array$().X(a) > 1) && (evidence$4 === null))) {
      throw $ct_jl_NullPointerException__T__(new $c_jl_NullPointerException(), "Ordering");
    }
    $m_ju_Arrays$().iZ(a, from, until, evidence$4);
  } else if ((a instanceof $ac_I)) {
    if ((evidence$4 === $m_s_math_Ordering$Int$())) {
      $m_ju_Arrays$().iT(a, from, until);
    } else {
      var evidence$2 = $m_s_reflect_ManifestFactory$IntManifest$();
      if ((((until - from) | 0) < 32)) {
        this.T(a, from, until, evidence$4);
      } else {
        var iK = ((((from + until) | 0) >>> 1) | 0);
        var sc = new $ac_I(((iK - from) | 0));
        if ((((iK - from) | 0) < 32)) {
          this.T(a, from, iK, evidence$4);
        } else {
          var iK$1 = ((((from + iK) | 0) >>> 1) | 0);
          this.B(a, from, iK$1, evidence$4, sc, evidence$2);
          this.B(a, iK$1, iK, evidence$4, sc, evidence$2);
          this.U(a, from, iK$1, iK, evidence$4, sc);
        }
        if ((((until - iK) | 0) < 32)) {
          this.T(a, iK, until, evidence$4);
        } else {
          var iK$2 = ((((iK + until) | 0) >>> 1) | 0);
          this.B(a, iK, iK$2, evidence$4, sc, evidence$2);
          this.B(a, iK$2, until, evidence$4, sc, evidence$2);
          this.U(a, iK, iK$2, until, evidence$4, sc);
        }
        this.U(a, from, iK, until, evidence$4, sc);
      }
    }
  } else if ((a instanceof $ac_D)) {
    var evidence$2$1 = $m_s_reflect_ManifestFactory$DoubleManifest$();
    if ((((until - from) | 0) < 32)) {
      this.T(a, from, until, evidence$4);
    } else {
      var iK$3 = ((((from + until) | 0) >>> 1) | 0);
      var sc$1 = new $ac_D(((iK$3 - from) | 0));
      if ((((iK$3 - from) | 0) < 32)) {
        this.T(a, from, iK$3, evidence$4);
      } else {
        var iK$4 = ((((from + iK$3) | 0) >>> 1) | 0);
        this.B(a, from, iK$4, evidence$4, sc$1, evidence$2$1);
        this.B(a, iK$4, iK$3, evidence$4, sc$1, evidence$2$1);
        this.U(a, from, iK$4, iK$3, evidence$4, sc$1);
      }
      if ((((until - iK$3) | 0) < 32)) {
        this.T(a, iK$3, until, evidence$4);
      } else {
        var iK$5 = ((((iK$3 + until) | 0) >>> 1) | 0);
        this.B(a, iK$3, iK$5, evidence$4, sc$1, evidence$2$1);
        this.B(a, iK$5, until, evidence$4, sc$1, evidence$2$1);
        this.U(a, iK$3, iK$5, until, evidence$4, sc$1);
      }
      this.U(a, from, iK$3, until, evidence$4, sc$1);
    }
  } else if ((a instanceof $ac_J)) {
    if ((evidence$4 === $m_s_math_Ordering$Long$())) {
      $m_ju_Arrays$().iV(a, from, until);
    } else {
      var evidence$2$2 = $m_s_reflect_ManifestFactory$LongManifest$();
      if ((((until - from) | 0) < 32)) {
        this.T(a, from, until, evidence$4);
      } else {
        var iK$6 = ((((from + until) | 0) >>> 1) | 0);
        var sc$2 = new $ac_J(((iK$6 - from) | 0));
        if ((((iK$6 - from) | 0) < 32)) {
          this.T(a, from, iK$6, evidence$4);
        } else {
          var iK$7 = ((((from + iK$6) | 0) >>> 1) | 0);
          this.B(a, from, iK$7, evidence$4, sc$2, evidence$2$2);
          this.B(a, iK$7, iK$6, evidence$4, sc$2, evidence$2$2);
          this.U(a, from, iK$7, iK$6, evidence$4, sc$2);
        }
        if ((((until - iK$6) | 0) < 32)) {
          this.T(a, iK$6, until, evidence$4);
        } else {
          var iK$8 = ((((iK$6 + until) | 0) >>> 1) | 0);
          this.B(a, iK$6, iK$8, evidence$4, sc$2, evidence$2$2);
          this.B(a, iK$8, until, evidence$4, sc$2, evidence$2$2);
          this.U(a, iK$6, iK$8, until, evidence$4, sc$2);
        }
        this.U(a, from, iK$6, until, evidence$4, sc$2);
      }
    }
  } else if ((a instanceof $ac_F)) {
    var evidence$2$3 = $m_s_reflect_ManifestFactory$FloatManifest$();
    if ((((until - from) | 0) < 32)) {
      this.T(a, from, until, evidence$4);
    } else {
      var iK$9 = ((((from + until) | 0) >>> 1) | 0);
      var sc$3 = new $ac_F(((iK$9 - from) | 0));
      if ((((iK$9 - from) | 0) < 32)) {
        this.T(a, from, iK$9, evidence$4);
      } else {
        var iK$10 = ((((from + iK$9) | 0) >>> 1) | 0);
        this.B(a, from, iK$10, evidence$4, sc$3, evidence$2$3);
        this.B(a, iK$10, iK$9, evidence$4, sc$3, evidence$2$3);
        this.U(a, from, iK$10, iK$9, evidence$4, sc$3);
      }
      if ((((until - iK$9) | 0) < 32)) {
        this.T(a, iK$9, until, evidence$4);
      } else {
        var iK$11 = ((((iK$9 + until) | 0) >>> 1) | 0);
        this.B(a, iK$9, iK$11, evidence$4, sc$3, evidence$2$3);
        this.B(a, iK$11, until, evidence$4, sc$3, evidence$2$3);
        this.U(a, iK$9, iK$11, until, evidence$4, sc$3);
      }
      this.U(a, from, iK$9, until, evidence$4, sc$3);
    }
  } else if ((a instanceof $ac_C)) {
    if ((evidence$4 === $m_s_math_Ordering$Char$())) {
      $m_ju_Arrays$().iR(a, from, until);
    } else {
      var evidence$2$4 = $m_s_reflect_ManifestFactory$CharManifest$();
      if ((((until - from) | 0) < 32)) {
        this.T(a, from, until, evidence$4);
      } else {
        var iK$12 = ((((from + until) | 0) >>> 1) | 0);
        var sc$4 = new $ac_C(((iK$12 - from) | 0));
        if ((((iK$12 - from) | 0) < 32)) {
          this.T(a, from, iK$12, evidence$4);
        } else {
          var iK$13 = ((((from + iK$12) | 0) >>> 1) | 0);
          this.B(a, from, iK$13, evidence$4, sc$4, evidence$2$4);
          this.B(a, iK$13, iK$12, evidence$4, sc$4, evidence$2$4);
          this.U(a, from, iK$13, iK$12, evidence$4, sc$4);
        }
        if ((((until - iK$12) | 0) < 32)) {
          this.T(a, iK$12, until, evidence$4);
        } else {
          var iK$14 = ((((iK$12 + until) | 0) >>> 1) | 0);
          this.B(a, iK$12, iK$14, evidence$4, sc$4, evidence$2$4);
          this.B(a, iK$14, until, evidence$4, sc$4, evidence$2$4);
          this.U(a, iK$12, iK$14, until, evidence$4, sc$4);
        }
        this.U(a, from, iK$12, until, evidence$4, sc$4);
      }
    }
  } else if ((a instanceof $ac_B)) {
    if ((evidence$4 === $m_s_math_Ordering$Byte$())) {
      $m_ju_Arrays$().iP(a, from, until);
    } else {
      var evidence$2$5 = $m_s_reflect_ManifestFactory$ByteManifest$();
      if ((((until - from) | 0) < 32)) {
        this.T(a, from, until, evidence$4);
      } else {
        var iK$15 = ((((from + until) | 0) >>> 1) | 0);
        var sc$5 = new $ac_B(((iK$15 - from) | 0));
        if ((((iK$15 - from) | 0) < 32)) {
          this.T(a, from, iK$15, evidence$4);
        } else {
          var iK$16 = ((((from + iK$15) | 0) >>> 1) | 0);
          this.B(a, from, iK$16, evidence$4, sc$5, evidence$2$5);
          this.B(a, iK$16, iK$15, evidence$4, sc$5, evidence$2$5);
          this.U(a, from, iK$16, iK$15, evidence$4, sc$5);
        }
        if ((((until - iK$15) | 0) < 32)) {
          this.T(a, iK$15, until, evidence$4);
        } else {
          var iK$17 = ((((iK$15 + until) | 0) >>> 1) | 0);
          this.B(a, iK$15, iK$17, evidence$4, sc$5, evidence$2$5);
          this.B(a, iK$17, until, evidence$4, sc$5, evidence$2$5);
          this.U(a, iK$15, iK$17, until, evidence$4, sc$5);
        }
        this.U(a, from, iK$15, until, evidence$4, sc$5);
      }
    }
  } else if ((a instanceof $ac_S)) {
    if ((evidence$4 === $m_s_math_Ordering$Short$())) {
      $m_ju_Arrays$().iX(a, from, until);
    } else {
      var evidence$2$6 = $m_s_reflect_ManifestFactory$ShortManifest$();
      if ((((until - from) | 0) < 32)) {
        this.T(a, from, until, evidence$4);
      } else {
        var iK$18 = ((((from + until) | 0) >>> 1) | 0);
        var sc$6 = new $ac_S(((iK$18 - from) | 0));
        if ((((iK$18 - from) | 0) < 32)) {
          this.T(a, from, iK$18, evidence$4);
        } else {
          var iK$19 = ((((from + iK$18) | 0) >>> 1) | 0);
          this.B(a, from, iK$19, evidence$4, sc$6, evidence$2$6);
          this.B(a, iK$19, iK$18, evidence$4, sc$6, evidence$2$6);
          this.U(a, from, iK$19, iK$18, evidence$4, sc$6);
        }
        if ((((until - iK$18) | 0) < 32)) {
          this.T(a, iK$18, until, evidence$4);
        } else {
          var iK$20 = ((((iK$18 + until) | 0) >>> 1) | 0);
          this.B(a, iK$18, iK$20, evidence$4, sc$6, evidence$2$6);
          this.B(a, iK$20, until, evidence$4, sc$6, evidence$2$6);
          this.U(a, iK$18, iK$20, until, evidence$4, sc$6);
        }
        this.U(a, from, iK$18, until, evidence$4, sc$6);
      }
    }
  } else if ((a instanceof $ac_Z)) {
    if ((evidence$4 === $m_s_math_Ordering$Boolean$())) {
      this.iL(a, from, until);
    } else {
      var evidence$2$7 = $m_s_reflect_ManifestFactory$BooleanManifest$();
      if ((((until - from) | 0) < 32)) {
        this.T(a, from, until, evidence$4);
      } else {
        var iK$21 = ((((from + until) | 0) >>> 1) | 0);
        var sc$7 = new $ac_Z(((iK$21 - from) | 0));
        if ((((iK$21 - from) | 0) < 32)) {
          this.T(a, from, iK$21, evidence$4);
        } else {
          var iK$22 = ((((from + iK$21) | 0) >>> 1) | 0);
          this.B(a, from, iK$22, evidence$4, sc$7, evidence$2$7);
          this.B(a, iK$22, iK$21, evidence$4, sc$7, evidence$2$7);
          this.U(a, from, iK$22, iK$21, evidence$4, sc$7);
        }
        if ((((until - iK$21) | 0) < 32)) {
          this.T(a, iK$21, until, evidence$4);
        } else {
          var iK$23 = ((((iK$21 + until) | 0) >>> 1) | 0);
          this.B(a, iK$21, iK$23, evidence$4, sc$7, evidence$2$7);
          this.B(a, iK$23, until, evidence$4, sc$7, evidence$2$7);
          this.U(a, iK$21, iK$23, until, evidence$4, sc$7);
        }
        this.U(a, from, iK$21, until, evidence$4, sc$7);
      }
    }
  } else if ((a === null)) {
    throw $ct_jl_NullPointerException__(new $c_jl_NullPointerException());
  } else {
    throw new $c_s_MatchError(a);
  }
});
var $d_s_util_Sorting$ = new $TypeData().i($c_s_util_Sorting$, "scala.util.Sorting$", ({
  ew: 1
}));
var $n_s_util_Sorting$;
function $m_s_util_Sorting$() {
  if ((!$n_s_util_Sorting$)) {
    $n_s_util_Sorting$ = new $c_s_util_Sorting$();
  }
  return $n_s_util_Sorting$;
}
/** @constructor */
function $c_s_util_hashing_MurmurHash3() {
}
$p = $c_s_util_hashing_MurmurHash3.prototype = new $h_O();
$p.constructor = $c_s_util_hashing_MurmurHash3;
/** @constructor */
function $h_s_util_hashing_MurmurHash3() {
}
$h_s_util_hashing_MurmurHash3.prototype = $p;
$p.b = (function(hash, data) {
  var h = this.ed(hash, data);
  var i = h;
  h = ((i << 13) | ((i >>> 19) | 0));
  return (((-430675100) + Math.imul(5, h)) | 0);
});
$p.ed = (function(hash, data) {
  var k = data;
  k = Math.imul((-862048943), k);
  var i = k;
  k = ((i << 15) | ((i >>> 17) | 0));
  k = Math.imul(461845907, k);
  return (hash ^ k);
});
$p.o = (function(hash, length) {
  return this.aw((hash ^ length));
});
$p.aw = (function(hash) {
  var h = hash;
  h = (h ^ ((h >>> 16) | 0));
  h = Math.imul((-2048144789), h);
  h = (h ^ ((h >>> 13) | 0));
  h = Math.imul((-1028477387), h);
  h = (h ^ ((h >>> 16) | 0));
  return h;
});
$p.cy = (function(x, seed, ignorePrefix) {
  var arr = x.ad();
  if ((arr === 0)) {
    return $f_T__hashCode__I(x.af());
  } else {
    var h = seed;
    if ((!ignorePrefix)) {
      h = this.b(h, $f_T__hashCode__I(x.af()));
    }
    var i = 0;
    while ((i < arr)) {
      h = this.b(h, $m_sr_Statics$().H(x.ae(i)));
      i = ((1 + i) | 0);
    }
    return this.o(h, arr);
  }
});
$p.gH = (function(xs, seed) {
  var a = 0;
  var b = 0;
  var n = 0;
  var c = 1;
  var iterator = xs.m();
  while (iterator.g()) {
    var x = iterator.e();
    var h = $m_sr_Statics$().H(x);
    a = ((a + h) | 0);
    b = (b ^ h);
    c = Math.imul(c, (1 | h));
    n = ((1 + n) | 0);
  }
  var h$2 = seed;
  h$2 = this.b(h$2, a);
  h$2 = this.b(h$2, b);
  h$2 = this.ed(h$2, c);
  return this.o(h$2, n);
});
$p.iB = (function(xs, seed) {
  var it = xs.m();
  var h = seed;
  if ((!it.g())) {
    return this.o(h, 0);
  }
  var x0 = it.e();
  if ((!it.g())) {
    return this.o(this.b(h, $m_sr_Statics$().H(x0)), 1);
  }
  var x1 = it.e();
  var initial = $m_sr_Statics$().H(x0);
  h = this.b(h, initial);
  var h0 = h;
  var prev = $m_sr_Statics$().H(x1);
  var rangeDiff = ((prev - initial) | 0);
  var i = 2;
  while (it.g()) {
    h = this.b(h, prev);
    var hash = $m_sr_Statics$().H(it.e());
    if (((rangeDiff !== ((hash - prev) | 0)) || (rangeDiff === 0))) {
      h = this.b(h, hash);
      i = ((1 + i) | 0);
      while (it.g()) {
        h = this.b(h, $m_sr_Statics$().H(it.e()));
        i = ((1 + i) | 0);
      }
      return this.o(h, i);
    }
    prev = hash;
    i = ((1 + i) | 0);
  }
  return this.aw(this.b(this.b(h0, rangeDiff), prev));
});
$p.he = (function(a, seed) {
  var h = seed;
  var l = $m_jl_reflect_Array$().X(a);
  switch (l) {
    case 0: {
      return this.o(h, 0);
      break;
    }
    case 1: {
      return this.o(this.b(h, $m_sr_Statics$().H($m_sr_ScalaRunTime$().L(a, 0))), 1);
      break;
    }
    default: {
      var initial = $m_sr_Statics$().H($m_sr_ScalaRunTime$().L(a, 0));
      h = this.b(h, initial);
      var h0 = h;
      var prev = $m_sr_Statics$().H($m_sr_ScalaRunTime$().L(a, 1));
      var rangeDiff = ((prev - initial) | 0);
      var i = 2;
      while ((i < l)) {
        h = this.b(h, prev);
        var hash = $m_sr_Statics$().H($m_sr_ScalaRunTime$().L(a, i));
        if (((rangeDiff !== ((hash - prev) | 0)) || (rangeDiff === 0))) {
          h = this.b(h, hash);
          i = ((1 + i) | 0);
          while ((i < l)) {
            h = this.b(h, $m_sr_Statics$().H($m_sr_ScalaRunTime$().L(a, i)));
            i = ((1 + i) | 0);
          }
          return this.o(h, l);
        }
        prev = hash;
        i = ((1 + i) | 0);
      }
      return this.aw(this.b(this.b(h0, rangeDiff), prev));
    }
  }
});
$p.gx = (function(start, step, last, seed) {
  return this.aw(this.b(this.b(this.b(seed, start), step), last));
});
$p.ie = (function(a, seed) {
  var h = seed;
  var l = a.h();
  switch (l) {
    case 0: {
      return this.o(h, 0);
      break;
    }
    case 1: {
      return this.o(this.b(h, $m_sr_Statics$().H(a.l(0))), 1);
      break;
    }
    default: {
      var initial = $m_sr_Statics$().H(a.l(0));
      h = this.b(h, initial);
      var h0 = h;
      var prev = $m_sr_Statics$().H(a.l(1));
      var rangeDiff = ((prev - initial) | 0);
      var i = 2;
      while ((i < l)) {
        h = this.b(h, prev);
        var hash = $m_sr_Statics$().H(a.l(i));
        if (((rangeDiff !== ((hash - prev) | 0)) || (rangeDiff === 0))) {
          h = this.b(h, hash);
          i = ((1 + i) | 0);
          while ((i < l)) {
            h = this.b(h, $m_sr_Statics$().H(a.l(i)));
            i = ((1 + i) | 0);
          }
          return this.o(h, l);
        }
        prev = hash;
        i = ((1 + i) | 0);
      }
      return this.aw(this.b(this.b(h0, rangeDiff), prev));
    }
  }
});
$p.ij = (function(xs, seed) {
  var n = 0;
  var h = seed;
  var rangeState = 0;
  var rangeDiff = 0;
  var prev = 0;
  var initial = 0;
  var elems = xs;
  while ((!elems.P())) {
    var head = elems.bJ();
    var tail = elems.b5();
    var hash = $m_sr_Statics$().H(head);
    h = this.b(h, hash);
    switch (rangeState) {
      case 0: {
        initial = hash;
        rangeState = 1;
        break;
      }
      case 1: {
        rangeDiff = ((hash - prev) | 0);
        rangeState = 2;
        break;
      }
      case 2: {
        if (((rangeDiff !== ((hash - prev) | 0)) || (rangeDiff === 0))) {
          rangeState = 3;
        }
        break;
      }
    }
    prev = hash;
    n = ((1 + n) | 0);
    elems = tail;
  }
  return ((rangeState === 2) ? this.gx(initial, rangeDiff, prev, seed) : this.o(h, n));
});
$p.hl = (function(a, seed) {
  var h = seed;
  var l = a.a.length;
  switch (l) {
    case 0: {
      return this.o(h, 0);
      break;
    }
    case 1: {
      return this.o(this.b(h, (a.a[0] ? 1231 : 1237)), 1);
      break;
    }
    default: {
      var initial = (a.a[0] ? 1231 : 1237);
      h = this.b(h, initial);
      var h0 = h;
      var prev = (a.a[1] ? 1231 : 1237);
      var rangeDiff = ((prev - initial) | 0);
      var i = 2;
      while ((i < l)) {
        h = this.b(h, prev);
        var hash = (a.a[i] ? 1231 : 1237);
        if (((rangeDiff !== ((hash - prev) | 0)) || (rangeDiff === 0))) {
          h = this.b(h, hash);
          i = ((1 + i) | 0);
          while ((i < l)) {
            h = this.b(h, (a.a[i] ? 1231 : 1237));
            i = ((1 + i) | 0);
          }
          return this.o(h, l);
        }
        prev = hash;
        i = ((1 + i) | 0);
      }
      return this.aw(this.b(this.b(h0, rangeDiff), prev));
    }
  }
});
$p.hf = (function(a, seed) {
  var h = seed;
  var l = a.a.length;
  switch (l) {
    case 0: {
      return this.o(h, 0);
      break;
    }
    case 1: {
      return this.o(this.b(h, a.a[0]), 1);
      break;
    }
    default: {
      var initial = a.a[0];
      h = this.b(h, initial);
      var h0 = h;
      var prev = a.a[1];
      var rangeDiff = ((prev - initial) | 0);
      var i = 2;
      while ((i < l)) {
        h = this.b(h, prev);
        var hash = a.a[i];
        if (((rangeDiff !== ((hash - prev) | 0)) || (rangeDiff === 0))) {
          h = this.b(h, hash);
          i = ((1 + i) | 0);
          while ((i < l)) {
            h = this.b(h, a.a[i]);
            i = ((1 + i) | 0);
          }
          return this.o(h, l);
        }
        prev = hash;
        i = ((1 + i) | 0);
      }
      return this.aw(this.b(this.b(h0, rangeDiff), prev));
    }
  }
});
$p.g9 = (function(a, seed) {
  var h = seed;
  var l = a.a.length;
  switch (l) {
    case 0: {
      return this.o(h, 0);
      break;
    }
    case 1: {
      return this.o(this.b(h, a.a[0]), 1);
      break;
    }
    default: {
      var initial = a.a[0];
      h = this.b(h, initial);
      var h0 = h;
      var prev = a.a[1];
      var rangeDiff = ((prev - initial) | 0);
      var i = 2;
      while ((i < l)) {
        h = this.b(h, prev);
        var hash = a.a[i];
        if (((rangeDiff !== ((hash - prev) | 0)) || (rangeDiff === 0))) {
          h = this.b(h, hash);
          i = ((1 + i) | 0);
          while ((i < l)) {
            h = this.b(h, a.a[i]);
            i = ((1 + i) | 0);
          }
          return this.o(h, l);
        }
        prev = hash;
        i = ((1 + i) | 0);
      }
      return this.aw(this.b(this.b(h0, rangeDiff), prev));
    }
  }
});
$p.hg = (function(a, seed) {
  var h = seed;
  var l = a.a.length;
  switch (l) {
    case 0: {
      return this.o(h, 0);
      break;
    }
    case 1: {
      return this.o(this.b(h, $m_sr_Statics$().ak(a.a[0])), 1);
      break;
    }
    default: {
      var initial = $m_sr_Statics$().ak(a.a[0]);
      h = this.b(h, initial);
      var h0 = h;
      var prev = $m_sr_Statics$().ak(a.a[1]);
      var rangeDiff = ((prev - initial) | 0);
      var i = 2;
      while ((i < l)) {
        h = this.b(h, prev);
        var hash = $m_sr_Statics$().ak(a.a[i]);
        if (((rangeDiff !== ((hash - prev) | 0)) || (rangeDiff === 0))) {
          h = this.b(h, hash);
          i = ((1 + i) | 0);
          while ((i < l)) {
            h = this.b(h, $m_sr_Statics$().ak(a.a[i]));
            i = ((1 + i) | 0);
          }
          return this.o(h, l);
        }
        prev = hash;
        i = ((1 + i) | 0);
      }
      return this.aw(this.b(this.b(h0, rangeDiff), prev));
    }
  }
});
$p.hh = (function(a, seed) {
  var h = seed;
  var l = a.a.length;
  switch (l) {
    case 0: {
      return this.o(h, 0);
      break;
    }
    case 1: {
      return this.o(this.b(h, $m_sr_Statics$().ak(a.a[0])), 1);
      break;
    }
    default: {
      var initial = $m_sr_Statics$().ak(a.a[0]);
      h = this.b(h, initial);
      var h0 = h;
      var prev = $m_sr_Statics$().ak(a.a[1]);
      var rangeDiff = ((prev - initial) | 0);
      var i = 2;
      while ((i < l)) {
        h = this.b(h, prev);
        var hash = $m_sr_Statics$().ak(a.a[i]);
        if (((rangeDiff !== ((hash - prev) | 0)) || (rangeDiff === 0))) {
          h = this.b(h, hash);
          i = ((1 + i) | 0);
          while ((i < l)) {
            h = this.b(h, $m_sr_Statics$().ak(a.a[i]));
            i = ((1 + i) | 0);
          }
          return this.o(h, l);
        }
        prev = hash;
        i = ((1 + i) | 0);
      }
      return this.aw(this.b(this.b(h0, rangeDiff), prev));
    }
  }
});
$p.ga = (function(a, seed) {
  var h = seed;
  var l = a.a.length;
  switch (l) {
    case 0: {
      return this.o(h, 0);
      break;
    }
    case 1: {
      return this.o(this.b(h, a.a[0]), 1);
      break;
    }
    default: {
      var initial = a.a[0];
      h = this.b(h, initial);
      var h0 = h;
      var prev = a.a[1];
      var rangeDiff = ((prev - initial) | 0);
      var i = 2;
      while ((i < l)) {
        h = this.b(h, prev);
        var hash = a.a[i];
        if (((rangeDiff !== ((hash - prev) | 0)) || (rangeDiff === 0))) {
          h = this.b(h, hash);
          i = ((1 + i) | 0);
          while ((i < l)) {
            h = this.b(h, a.a[i]);
            i = ((1 + i) | 0);
          }
          return this.o(h, l);
        }
        prev = hash;
        i = ((1 + i) | 0);
      }
      return this.aw(this.b(this.b(h0, rangeDiff), prev));
    }
  }
});
$p.hi = (function(a, seed) {
  var h = seed;
  var l = a.a.length;
  switch (l) {
    case 0: {
      return this.o(h, 0);
      break;
    }
    case 1: {
      var $x_1 = h;
      var t = a.a[0];
      return this.o(this.b($x_1, $m_sr_Statics$().cw(new $c_RTLong(t.c, t.d))), 1);
      break;
    }
    default: {
      var t$1 = a.a[0];
      var initial = $m_sr_Statics$().cw(new $c_RTLong(t$1.c, t$1.d));
      h = this.b(h, initial);
      var h0 = h;
      var t$2 = a.a[1];
      var prev = $m_sr_Statics$().cw(new $c_RTLong(t$2.c, t$2.d));
      var rangeDiff = ((prev - initial) | 0);
      var i = 2;
      while ((i < l)) {
        h = this.b(h, prev);
        var t$3 = a.a[i];
        var hash = $m_sr_Statics$().cw(new $c_RTLong(t$3.c, t$3.d));
        if (((rangeDiff !== ((hash - prev) | 0)) || (rangeDiff === 0))) {
          h = this.b(h, hash);
          i = ((1 + i) | 0);
          while ((i < l)) {
            var $x_2 = h;
            var t$4 = a.a[i];
            h = this.b($x_2, $m_sr_Statics$().cw(new $c_RTLong(t$4.c, t$4.d)));
            i = ((1 + i) | 0);
          }
          return this.o(h, l);
        }
        prev = hash;
        i = ((1 + i) | 0);
      }
      return this.aw(this.b(this.b(h0, rangeDiff), prev));
    }
  }
});
$p.hj = (function(a, seed) {
  var h = seed;
  var l = a.a.length;
  switch (l) {
    case 0: {
      return this.o(h, 0);
      break;
    }
    case 1: {
      return this.o(this.b(h, a.a[0]), 1);
      break;
    }
    default: {
      var initial = a.a[0];
      h = this.b(h, initial);
      var h0 = h;
      var prev = a.a[1];
      var rangeDiff = ((prev - initial) | 0);
      var i = 2;
      while ((i < l)) {
        h = this.b(h, prev);
        var hash = a.a[i];
        if (((rangeDiff !== ((hash - prev) | 0)) || (rangeDiff === 0))) {
          h = this.b(h, hash);
          i = ((1 + i) | 0);
          while ((i < l)) {
            h = this.b(h, a.a[i]);
            i = ((1 + i) | 0);
          }
          return this.o(h, l);
        }
        prev = hash;
        i = ((1 + i) | 0);
      }
      return this.aw(this.b(this.b(h0, rangeDiff), prev));
    }
  }
});
$p.hk = (function(a, seed) {
  var h = seed;
  var l = a.a.length;
  switch (l) {
    case 0: {
      return this.o(h, 0);
      break;
    }
    case 1: {
      return this.o(this.b(h, 0), 1);
      break;
    }
    default: {
      h = this.b(h, 0);
      var h0 = h;
      var prev = 0;
      var rangeDiff = prev;
      var i = 2;
      while ((i < l)) {
        h = this.b(h, prev);
        if (((rangeDiff !== ((-prev) | 0)) || (rangeDiff === 0))) {
          h = this.b(h, 0);
          i = ((1 + i) | 0);
          while ((i < l)) {
            h = this.b(h, 0);
            i = ((1 + i) | 0);
          }
          return this.o(h, l);
        }
        prev = 0;
        i = ((1 + i) | 0);
      }
      return this.aw(this.b(this.b(h0, rangeDiff), prev));
    }
  }
});
function $p_jl_Character$__nonASCIIZeroDigitCodePoints$lzycompute__AI($thiz) {
  if (((((32 & $thiz.dD) << 24) >> 24) === 0)) {
    $thiz.ep = new $ac_I(new Int32Array([1632, 1776, 1984, 2406, 2534, 2662, 2790, 2918, 3046, 3174, 3302, 3430, 3558, 3664, 3792, 3872, 4160, 4240, 6112, 6160, 6470, 6608, 6784, 6800, 6992, 7088, 7232, 7248, 42528, 43216, 43264, 43472, 43504, 43600, 44016, 65296, 66720, 68912, 69734, 69872, 69942, 70096, 70384, 70736, 70864, 71248, 71360, 71472, 71904, 72016, 72784, 73040, 73120, 73552, 92768, 92864, 93008, 120782, 120792, 120802, 120812, 120822, 123200, 123632, 124144, 125264, 130032]));
    $thiz.dD = (((32 | $thiz.dD) << 24) >> 24);
  }
  return $thiz.ep;
}
function $p_jl_Character$__nonASCIIZeroDigitCodePoints__AI($thiz) {
  return (((((32 & $thiz.dD) << 24) >> 24) === 0) ? $p_jl_Character$__nonASCIIZeroDigitCodePoints$lzycompute__AI($thiz) : $thiz.ep);
}
/** @constructor */
function $c_jl_Character$() {
  this.ep = null;
  this.dD = 0;
}
$p = $c_jl_Character$.prototype = new $h_O();
$p.constructor = $c_jl_Character$;
/** @constructor */
function $h_jl_Character$() {
}
$h_jl_Character$.prototype = $p;
$p.hI = (function(codePoint, radix) {
  if ((codePoint < 256)) {
    var value = (((codePoint >= 48) && (codePoint <= 57)) ? (((-48) + codePoint) | 0) : (((codePoint >= 65) && (codePoint <= 90)) ? (((-55) + codePoint) | 0) : (((codePoint >= 97) && (codePoint <= 122)) ? (((-87) + codePoint) | 0) : (-1))));
  } else if (((codePoint >= 65313) && (codePoint <= 65338))) {
    var value = (((-65303) + codePoint) | 0);
  } else if (((codePoint >= 65345) && (codePoint <= 65370))) {
    var value = (((-65335) + codePoint) | 0);
  } else {
    var p = $m_ju_Arrays$().gc($p_jl_Character$__nonASCIIZeroDigitCodePoints__AI(this), codePoint);
    var zeroCodePointIndex = ((p < 0) ? (((-2) - p) | 0) : p);
    if ((zeroCodePointIndex < 0)) {
      var value = (-1);
    } else {
      var v = ((codePoint - $p_jl_Character$__nonASCIIZeroDigitCodePoints__AI(this).a[zeroCodePointIndex]) | 0);
      var value = ((v > 9) ? (-1) : v);
    }
  }
  return ((value < radix) ? value : (-1));
});
var $d_jl_Character$ = new $TypeData().i($c_jl_Character$, "java.lang.Character$", ({
  bm: 1,
  a: 1
}));
var $n_jl_Character$;
function $m_jl_Character$() {
  if ((!$n_jl_Character$)) {
    $n_jl_Character$ = new $c_jl_Character$();
  }
  return $n_jl_Character$;
}
/** @constructor */
function $c_jl_Double$() {
}
$p = $c_jl_Double$.prototype = new $h_O();
$p.constructor = $c_jl_Double$;
/** @constructor */
function $h_jl_Double$() {
}
$h_jl_Double$.prototype = $p;
$p.f5 = (function(a, b) {
  if ((a !== a)) {
    return ((b !== b) ? 0 : 1);
  } else if ((b !== b)) {
    return (-1);
  } else if ((a === b)) {
    if ((a === 0.0)) {
      var ainf = (1.0 / a);
      return ((ainf === (1.0 / b)) ? 0 : ((ainf < 0.0) ? (-1) : 1));
    } else {
      return 0;
    }
  } else {
    return ((a < b) ? (-1) : 1);
  }
});
var $d_jl_Double$ = new $TypeData().i($c_jl_Double$, "java.lang.Double$", ({
  bp: 1,
  a: 1
}));
var $n_jl_Double$;
function $m_jl_Double$() {
  if ((!$n_jl_Double$)) {
    $n_jl_Double$ = new $c_jl_Double$();
  }
  return $n_jl_Double$;
}
function $ps_jl_Integer$__fail$1__T__E(s$1) {
  throw new $c_jl_NumberFormatException((("For input string: \"" + s$1) + "\""));
}
/** @constructor */
function $c_jl_Integer$() {
}
$p = $c_jl_Integer$.prototype = new $h_O();
$p.constructor = $c_jl_Integer$;
/** @constructor */
function $h_jl_Integer$() {
}
$h_jl_Integer$.prototype = $p;
$p.iC = (function(s, radix) {
  var len = ((s === null) ? 0 : s.length);
  if ((((len === 0) || (radix < 2)) || (radix > 36))) {
    $ps_jl_Integer$__fail$1__T__E(s);
  }
  var firstChar = s.charCodeAt(0);
  var negative = (firstChar === 45);
  var maxAbsValue = (negative ? 2.147483648E9 : 2.147483647E9);
  var i = ((negative || (firstChar === 43)) ? 1 : 0);
  if ((i >= s.length)) {
    $ps_jl_Integer$__fail$1__T__E(s);
  }
  var result = 0.0;
  while ((i !== len)) {
    var digit = $m_jl_Character$().hI(s.charCodeAt(i), radix);
    result = ((result * radix) + digit);
    if (((digit === (-1)) || (result > maxAbsValue))) {
      $ps_jl_Integer$__fail$1__T__E(s);
    }
    i = ((1 + i) | 0);
  }
  return (negative ? (((-result) | 0.0) | 0) : ((result | 0.0) | 0));
});
var $d_jl_Integer$ = new $TypeData().i($c_jl_Integer$, "java.lang.Integer$", ({
  bt: 1,
  a: 1
}));
var $n_jl_Integer$;
function $m_jl_Integer$() {
  if ((!$n_jl_Integer$)) {
    $n_jl_Integer$ = new $c_jl_Integer$();
  }
  return $n_jl_Integer$;
}
/** @constructor */
function $c_jl_Number() {
}
$p = $c_jl_Number.prototype = new $h_O();
$p.constructor = $c_jl_Number;
/** @constructor */
function $h_jl_Number() {
}
$h_jl_Number.prototype = $p;
function $is_jl_Number(obj) {
  return (((obj instanceof $c_jl_Number) || ((typeof obj) === "number")) || (obj instanceof $c_RTLong));
}
function $isArrayOf_jl_Number(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.S)));
}
/** @constructor */
function $c_jl_String$() {
}
$p = $c_jl_String$.prototype = new $h_O();
$p.constructor = $c_jl_String$;
/** @constructor */
function $h_jl_String$() {
}
$h_jl_String$.prototype = $p;
$p.io = (function(value, offset, count) {
  var end = ((offset + count) | 0);
  if ((((offset < 0) || (end < offset)) || (end > value.a.length))) {
    throw new $c_jl_StringIndexOutOfBoundsException();
  }
  var result = "";
  var i = offset;
  while ((i !== end)) {
    result = (result + ("" + $cToS(value.a[i])));
    i = ((1 + i) | 0);
  }
  return result;
});
var $d_jl_String$ = new $TypeData().i($c_jl_String$, "java.lang.String$", ({
  bB: 1,
  a: 1
}));
var $n_jl_String$;
function $m_jl_String$() {
  if ((!$n_jl_String$)) {
    $n_jl_String$ = new $c_jl_String$();
  }
  return $n_jl_String$;
}
function $ct_jl_Throwable__T__jl_Throwable__Z__Z__($thiz, s, e, enableSuppression, writableStackTrace) {
  $thiz.fn = s;
  if (writableStackTrace) {
    $thiz.i3();
  }
  return $thiz;
}
class $c_jl_Throwable extends Error {
  constructor() {
    super();
    this.fn = null;
  }
  e9() {
    return this.fn;
  }
  i3() {
    var reference = ((this instanceof $c_sjs_js_JavaScriptException) ? this.bH : this);
    if ((Object.prototype.toString.call(reference) !== "[object Error]")) {
      if (((Error.captureStackTrace === (void 0)) || (!(!Object.isSealed(this))))) {
        new Error();
      } else {
        Error.captureStackTrace(this);
      }
    }
    return this;
  }
  A() {
    var className = $objectClassName(this);
    var message = this.e9();
    return ((message === null) ? className : ((className + ": ") + message));
  }
  x() {
    return $c_O.prototype.x.call(this);
  }
  p(that) {
    return $c_O.prototype.p.call(this, that);
  }
  get "message"() {
    var m = this.e9();
    return ((m === null) ? "" : m);
  }
  get "name"() {
    return $objectClassName(this);
  }
  "toString"() {
    return this.A();
  }
}
function $isArrayOf_jl_Throwable(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.A)));
}
/** @constructor */
function $c_ju_Arrays$NaturalComparator$() {
}
$p = $c_ju_Arrays$NaturalComparator$.prototype = new $h_O();
$p.constructor = $c_ju_Arrays$NaturalComparator$;
/** @constructor */
function $h_ju_Arrays$NaturalComparator$() {
}
$h_ju_Arrays$NaturalComparator$.prototype = $p;
$p.S = (function(o1, o2) {
  return $dp_compareTo__O__I(o1, o2);
});
var $d_ju_Arrays$NaturalComparator$ = new $TypeData().i($c_ju_Arrays$NaturalComparator$, "java.util.Arrays$NaturalComparator$", ({
  bJ: 1,
  C: 1
}));
var $n_ju_Arrays$NaturalComparator$;
function $m_ju_Arrays$NaturalComparator$() {
  if ((!$n_ju_Arrays$NaturalComparator$)) {
    $n_ju_Arrays$NaturalComparator$ = new $c_ju_Arrays$NaturalComparator$();
  }
  return $n_ju_Arrays$NaturalComparator$;
}
/** @constructor */
function $c_ju_internal_GenericArrayOps$ReusableAnyRefArrayOps$() {
}
$p = $c_ju_internal_GenericArrayOps$ReusableAnyRefArrayOps$.prototype = new $h_O();
$p.constructor = $c_ju_internal_GenericArrayOps$ReusableAnyRefArrayOps$;
/** @constructor */
function $h_ju_internal_GenericArrayOps$ReusableAnyRefArrayOps$() {
}
$h_ju_internal_GenericArrayOps$ReusableAnyRefArrayOps$.prototype = $p;
$p.aL = (function(a, i, v) {
  a.a[i] = v;
});
$p.aa = (function(a, i) {
  return a.a[i];
});
var $d_ju_internal_GenericArrayOps$ReusableAnyRefArrayOps$ = new $TypeData().i($c_ju_internal_GenericArrayOps$ReusableAnyRefArrayOps$, "java.util.internal.GenericArrayOps$ReusableAnyRefArrayOps$", ({
  bR: 1,
  T: 1
}));
var $n_ju_internal_GenericArrayOps$ReusableAnyRefArrayOps$;
function $m_ju_internal_GenericArrayOps$ReusableAnyRefArrayOps$() {
  if ((!$n_ju_internal_GenericArrayOps$ReusableAnyRefArrayOps$)) {
    $n_ju_internal_GenericArrayOps$ReusableAnyRefArrayOps$ = new $c_ju_internal_GenericArrayOps$ReusableAnyRefArrayOps$();
  }
  return $n_ju_internal_GenericArrayOps$ReusableAnyRefArrayOps$;
}
/** @constructor */
function $c_Llex1dx_Lex$$anon$3() {
}
$p = $c_Llex1dx_Lex$$anon$3.prototype = new $h_O();
$p.constructor = $c_Llex1dx_Lex$$anon$3;
/** @constructor */
function $h_Llex1dx_Lex$$anon$3() {
}
$h_Llex1dx_Lex$$anon$3.prototype = $p;
$p.S = (function(x$0, x$1) {
  var this$1 = $m_Llex1dx_Lex$();
  return ($p_Llex1dx_Lex$__less$1__D__D__D__D__Z(this$1, (+x$0.Y), (+x$0.a0), (+x$1.Y), (+x$1.a0)) ? (-1) : ($p_Llex1dx_Lex$__less$1__D__D__D__D__Z(this$1, (+x$1.Y), (+x$1.a0), (+x$0.Y), (+x$0.a0)) ? 1 : 0));
});
var $d_Llex1dx_Lex$$anon$3 = new $TypeData().i($c_Llex1dx_Lex$$anon$3, "lex1dx.Lex$$anon$3", ({
  bZ: 1,
  C: 1
}));
function $p_s_Array$__slowcopy__O__I__O__I__I__V($thiz, src, srcPos, dest, destPos, length) {
  var i = srcPos;
  var j = destPos;
  var srcUntil = ((srcPos + length) | 0);
  while ((i < srcUntil)) {
    $m_sr_ScalaRunTime$().aR(dest, j, $m_sr_ScalaRunTime$().L(src, i));
    i = ((1 + i) | 0);
    j = ((1 + j) | 0);
  }
}
function $p_s_Array$__newUnitArray__I__Ajl_Void($thiz, len) {
  var result = new ($d_jl_Void.r().C)(len);
  $m_ju_Arrays$().i2(result, (void 0));
  return result;
}
/** @constructor */
function $c_s_Array$() {
}
$p = $c_s_Array$.prototype = new $h_O();
$p.constructor = $c_s_Array$;
/** @constructor */
function $h_s_Array$() {
}
$h_s_Array$.prototype = $p;
$p.i7 = (function(it, evidence$3) {
  var n = it.E();
  if ((n > (-1))) {
    var elements = evidence$3.ab(n);
    var iterator = it.m();
    var i = 0;
    while ((i < n)) {
      $m_sr_ScalaRunTime$().aR(elements, i, iterator.e());
      i = ((1 + i) | 0);
    }
    return elements;
  } else {
    var capacity = 0;
    var size = 0;
    var jsElems = null;
    var elementClass = evidence$3.a8();
    capacity = 0;
    size = 0;
    var isCharArrayBuilder = (elementClass === $d_C.l());
    jsElems = [];
    var iterator$2 = it.m();
    while (iterator$2.g()) {
      var elem = iterator$2.e();
      var unboxedElem = (isCharArrayBuilder ? $uC(elem) : ((elem === null) ? elementClass.r.z : elem));
      jsElems.push(unboxedElem);
    }
    var elemRuntimeClass = ((elementClass === $d_V.l()) ? $d_jl_Void.l() : (((elementClass === $d_sr_Null$.l()) || (elementClass === $d_sr_Nothing$.l())) ? $d_O.l() : elementClass));
    return elemRuntimeClass.r.r().w(jsElems);
  }
});
$p.bl = (function(src, srcPos, dest, destPos, length) {
  var srcClass = $objectGetClass(src);
  if ((srcClass.r.Z && $objectGetClass(dest).r.R(srcClass.r))) {
    src.j(srcPos, dest, destPos, length);
  } else {
    $p_s_Array$__slowcopy__O__I__O__I__I__V(this, src, srcPos, dest, destPos, length);
  }
});
$p.hw = (function(original, newLength) {
  if ($isArrayOf_jl_Void(original, 1)) {
    return $p_s_Array$__newUnitArray__I__Ajl_Void(this, newLength);
  } else if ((original instanceof $ac_O)) {
    return $m_ju_Arrays$().I(original, newLength);
  } else if ((original instanceof $ac_I)) {
    return $m_ju_Arrays$().dn(original, newLength);
  } else if ((original instanceof $ac_D)) {
    return $m_ju_Arrays$().e7(original, newLength);
  } else if ((original instanceof $ac_J)) {
    return $m_ju_Arrays$().gg(original, newLength);
  } else if ((original instanceof $ac_F)) {
    return $m_ju_Arrays$().hx(original, newLength);
  } else if ((original instanceof $ac_C)) {
    return $m_ju_Arrays$().gf(original, newLength);
  } else if ((original instanceof $ac_B)) {
    return $m_ju_Arrays$().ge(original, newLength);
  } else if ((original instanceof $ac_S)) {
    return $m_ju_Arrays$().gh(original, newLength);
  } else if ((original instanceof $ac_Z)) {
    return $m_ju_Arrays$().gi(original, newLength);
  } else {
    throw new $c_s_MatchError(original);
  }
});
$p.hv = (function(original, newLength, ct) {
  var runtimeClass = ct.a8();
  if (((runtimeClass !== null) && (runtimeClass === $d_V.l()))) {
    return $p_s_Array$__newUnitArray__I__Ajl_Void(this, newLength);
  } else if (runtimeClass.r.R($objectGetClass(original).r.Q().r)) {
    return (runtimeClass.r.X ? this.hw(original, newLength) : $m_ju_Arrays$().gj(original, newLength, $objectGetClass(runtimeClass.r.U(0))));
  } else {
    var dest = ct.ab(newLength);
    $m_s_Array$().bl(original, 0, dest, 0, $m_jl_reflect_Array$().X(original));
    return dest;
  }
});
$p.hW = (function(xs, ys) {
  if ((xs === ys)) {
    return true;
  }
  if ((xs.a.length !== ys.a.length)) {
    return false;
  }
  var len = xs.a.length;
  var i = 0;
  while ((i < len)) {
    if ((!$m_sr_BoxesRunTime$().al(xs.a[i], ys.a[i]))) {
      return false;
    }
    i = ((1 + i) | 0);
  }
  return true;
});
var $d_s_Array$ = new $TypeData().i($c_s_Array$, "scala.Array$", ({
  ce: 1,
  a: 1
}));
var $n_s_Array$;
function $m_s_Array$() {
  if ((!$n_s_Array$)) {
    $n_s_Array$ = new $c_s_Array$();
  }
  return $n_s_Array$;
}
/** @constructor */
function $c_s_LowPriorityImplicits() {
}
$p = $c_s_LowPriorityImplicits.prototype = new $h_s_LowPriorityImplicits2();
$p.constructor = $c_s_LowPriorityImplicits;
/** @constructor */
function $h_s_LowPriorityImplicits() {
}
$h_s_LowPriorityImplicits.prototype = $p;
$p.fk = (function(xs) {
  return ((xs !== null) ? new $c_scm_ArraySeq$ofInt(xs) : null);
});
function $p_sci_Range$__description__I__I__I__Z__T($thiz, start, end, step, isInclusive) {
  return ((((start + (isInclusive ? " to " : " until ")) + end) + " by ") + step);
}
/** @constructor */
function $c_sci_Range$() {
}
$p = $c_sci_Range$.prototype = new $h_O();
$p.constructor = $c_sci_Range$;
/** @constructor */
function $h_sci_Range$() {
}
$h_sci_Range$.prototype = $p;
$p.gA = (function(start, end, step, isInclusive) {
  throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), ($p_sci_Range$__description__I__I__I__Z__T(this, start, end, step, isInclusive) + ": seqs cannot contain more than Int.MaxValue elements."));
});
$p.iJ = (function(what) {
  return $ct_ju_NoSuchElementException__T__(new $c_ju_NoSuchElementException(), (what + " on empty Range"));
});
var $d_sci_Range$ = new $TypeData().i($c_sci_Range$, "scala.collection.immutable.Range$", ({
  d3: 1,
  a: 1
}));
var $n_sci_Range$;
function $m_sci_Range$() {
  if ((!$n_sci_Range$)) {
    $n_sci_Range$ = new $c_sci_Range$();
  }
  return $n_sci_Range$;
}
function $f_scm_Growable__addAll__sc_IterableOnce__scm_Growable($thiz, elems) {
  if ((elems === $thiz)) {
    $thiz.dj($m_scm_Buffer$().gm(elems));
  } else {
    var it = elems.m();
    while (it.g()) {
      $thiz.dk(it.e());
    }
  }
  return $thiz;
}
/** @constructor */
function $c_s_reflect_ClassTag$() {
  this.gY = null;
  this.h7 = null;
  this.gZ = null;
  this.h2 = null;
  this.h3 = null;
  this.h1 = null;
  this.h0 = null;
  this.gX = null;
  this.h8 = null;
  this.gV = null;
  this.h6 = null;
  this.gW = null;
  this.h4 = null;
  this.h5 = null;
  $n_s_reflect_ClassTag$ = this;
  this.gY = $m_s_reflect_ManifestFactory$ByteManifest$();
  this.h7 = $m_s_reflect_ManifestFactory$ShortManifest$();
  this.gZ = $m_s_reflect_ManifestFactory$CharManifest$();
  this.h2 = $m_s_reflect_ManifestFactory$IntManifest$();
  this.h3 = $m_s_reflect_ManifestFactory$LongManifest$();
  this.h1 = $m_s_reflect_ManifestFactory$FloatManifest$();
  this.h0 = $m_s_reflect_ManifestFactory$DoubleManifest$();
  this.gX = $m_s_reflect_ManifestFactory$BooleanManifest$();
  this.h8 = $m_s_reflect_ManifestFactory$UnitManifest$();
  this.gV = $m_s_reflect_ManifestFactory$AnyManifest$();
  this.h6 = $m_s_reflect_ManifestFactory$ObjectManifest$();
  this.gW = $m_s_reflect_ManifestFactory$ObjectManifest$();
  this.h4 = $m_s_reflect_ManifestFactory$NothingManifest$();
  this.h5 = $m_s_reflect_ManifestFactory$NullManifest$();
}
$p = $c_s_reflect_ClassTag$.prototype = new $h_O();
$p.constructor = $c_s_reflect_ClassTag$;
/** @constructor */
function $h_s_reflect_ClassTag$() {
}
$h_s_reflect_ClassTag$.prototype = $p;
$p.e2 = (function(runtimeClass1) {
  return ((runtimeClass1 === $d_B.l()) ? $m_s_reflect_ManifestFactory$ByteManifest$() : ((runtimeClass1 === $d_S.l()) ? $m_s_reflect_ManifestFactory$ShortManifest$() : ((runtimeClass1 === $d_C.l()) ? $m_s_reflect_ManifestFactory$CharManifest$() : ((runtimeClass1 === $d_I.l()) ? $m_s_reflect_ManifestFactory$IntManifest$() : ((runtimeClass1 === $d_J.l()) ? $m_s_reflect_ManifestFactory$LongManifest$() : ((runtimeClass1 === $d_F.l()) ? $m_s_reflect_ManifestFactory$FloatManifest$() : ((runtimeClass1 === $d_D.l()) ? $m_s_reflect_ManifestFactory$DoubleManifest$() : ((runtimeClass1 === $d_Z.l()) ? $m_s_reflect_ManifestFactory$BooleanManifest$() : ((runtimeClass1 === $d_V.l()) ? $m_s_reflect_ManifestFactory$UnitManifest$() : ((runtimeClass1 === $d_O.l()) ? $m_s_reflect_ManifestFactory$ObjectManifest$() : ((runtimeClass1 === $d_sr_Nothing$.l()) ? $m_s_reflect_ManifestFactory$NothingManifest$() : ((runtimeClass1 === $d_sr_Null$.l()) ? $m_s_reflect_ManifestFactory$NullManifest$() : new $c_s_reflect_ClassTag$GenericClassTag(runtimeClass1)))))))))))));
});
var $d_s_reflect_ClassTag$ = new $TypeData().i($c_s_reflect_ClassTag$, "scala.reflect.ClassTag$", ({
  dN: 1,
  a: 1
}));
var $n_s_reflect_ClassTag$;
function $m_s_reflect_ClassTag$() {
  if ((!$n_s_reflect_ClassTag$)) {
    $n_s_reflect_ClassTag$ = new $c_s_reflect_ClassTag$();
  }
  return $n_s_reflect_ClassTag$;
}
/** @constructor */
function $c_sr_AbstractFunction0() {
}
$p = $c_sr_AbstractFunction0.prototype = new $h_O();
$p.constructor = $c_sr_AbstractFunction0;
/** @constructor */
function $h_sr_AbstractFunction0() {
}
$h_sr_AbstractFunction0.prototype = $p;
$p.A = (function() {
  return "<function0>";
});
/** @constructor */
function $c_sr_AbstractFunction1() {
}
$p = $c_sr_AbstractFunction1.prototype = new $h_O();
$p.constructor = $c_sr_AbstractFunction1;
/** @constructor */
function $h_sr_AbstractFunction1() {
}
$h_sr_AbstractFunction1.prototype = $p;
$p.A = (function() {
  return "<function1>";
});
/** @constructor */
function $c_sr_AbstractFunction2() {
}
$p = $c_sr_AbstractFunction2.prototype = new $h_O();
$p.constructor = $c_sr_AbstractFunction2;
/** @constructor */
function $h_sr_AbstractFunction2() {
}
$h_sr_AbstractFunction2.prototype = $p;
$p.A = (function() {
  return "<function2>";
});
/** @constructor */
function $c_sr_IntRef(elem) {
  this.aC = 0;
  this.aC = elem;
}
$p = $c_sr_IntRef.prototype = new $h_O();
$p.constructor = $c_sr_IntRef;
/** @constructor */
function $h_sr_IntRef() {
}
$h_sr_IntRef.prototype = $p;
$p.A = (function() {
  return ("" + this.aC);
});
var $d_sr_IntRef = new $TypeData().i($c_sr_IntRef, "scala.runtime.IntRef", ({
  eh: 1,
  a: 1
}));
/** @constructor */
function $c_sr_ObjectRef(elem) {
  this.R = null;
  this.R = elem;
}
$p = $c_sr_ObjectRef.prototype = new $h_O();
$p.constructor = $c_sr_ObjectRef;
/** @constructor */
function $h_sr_ObjectRef() {
}
$h_sr_ObjectRef.prototype = $p;
$p.A = (function() {
  return ("" + this.R);
});
var $d_sr_ObjectRef = new $TypeData().i($c_sr_ObjectRef, "scala.runtime.ObjectRef", ({
  ek: 1,
  a: 1
}));
/** @constructor */
function $c_s_util_hashing_MurmurHash3$() {
  this.a9 = 0;
  this.fU = 0;
  this.fV = 0;
  $n_s_util_hashing_MurmurHash3$ = this;
  this.a9 = $f_T__hashCode__I("Seq");
  this.fU = $f_T__hashCode__I("Map");
  this.fV = $f_T__hashCode__I("Set");
  this.gH($m_sci_Nil$(), this.fU);
}
$p = $c_s_util_hashing_MurmurHash3$.prototype = new $h_s_util_hashing_MurmurHash3();
$p.constructor = $c_s_util_hashing_MurmurHash3$;
/** @constructor */
function $h_s_util_hashing_MurmurHash3$() {
}
$h_s_util_hashing_MurmurHash3$.prototype = $p;
$p.gC = (function(xs) {
  return ($is_sc_IndexedSeq(xs) ? this.ie(xs, this.a9) : ((xs instanceof $c_sci_List) ? this.ij(xs, this.a9) : this.iB(xs, this.a9)));
});
var $d_s_util_hashing_MurmurHash3$ = new $TypeData().i($c_s_util_hashing_MurmurHash3$, "scala.util.hashing.MurmurHash3$", ({
  ey: 1,
  ex: 1
}));
var $n_s_util_hashing_MurmurHash3$;
function $m_s_util_hashing_MurmurHash3$() {
  if ((!$n_s_util_hashing_MurmurHash3$)) {
    $n_s_util_hashing_MurmurHash3$ = new $c_s_util_hashing_MurmurHash3$();
  }
  return $n_s_util_hashing_MurmurHash3$;
}
/** @constructor */
function $c_jl_Class($data) {
  this.r = $data;
}
$p = $c_jl_Class.prototype = new $h_O();
$p.constructor = $c_jl_Class;
/** @constructor */
function $h_jl_Class() {
}
$h_jl_Class.prototype = $p;
$p.A = (function() {
  return ((this.r.Y ? "interface " : (this.r.X ? "" : "class ")) + this.r.N);
});
var $d_jl_Class = new $TypeData().i($c_jl_Class, "java.lang.Class", ({
  bn: 1,
  a: 1,
  K: 1
}));
class $c_jl_Exception extends $c_jl_Throwable {
}
function $s_Llex1dx_Mode$__Tuned__Llex1dx_Mode() {
  $m_Llex1dx_Mode$();
  return $t_Llex1dx_Mode$__Tuned;
}
function $s_Llex1dx_Mode$__Sig5__Llex1dx_Mode() {
  $m_Llex1dx_Mode$();
  return $t_Llex1dx_Mode$__Sig5;
}
function $s_Llex1dx_Mode$__Exact__Llex1dx_Mode() {
  $m_Llex1dx_Mode$();
  return $t_Llex1dx_Mode$__Exact;
}
/** @constructor */
function $c_Llex1dx_Mode$() {
  $n_Llex1dx_Mode$ = this;
  $t_Llex1dx_Mode$__Tuned = new $c_Llex1dx_Mode$$anon$1("Tuned", 0);
  $t_Llex1dx_Mode$__Sig5 = new $c_Llex1dx_Mode$$anon$1("Sig5", 1);
  $t_Llex1dx_Mode$__Exact = new $c_Llex1dx_Mode$$anon$1("Exact", 2);
  $s_Llex1dx_Mode$__Tuned__Llex1dx_Mode();
  $s_Llex1dx_Mode$__Sig5__Llex1dx_Mode();
  $s_Llex1dx_Mode$__Exact__Llex1dx_Mode();
}
$p = $c_Llex1dx_Mode$.prototype = new $h_O();
$p.constructor = $c_Llex1dx_Mode$;
/** @constructor */
function $h_Llex1dx_Mode$() {
}
$h_Llex1dx_Mode$.prototype = $p;
var $d_Llex1dx_Mode$ = new $TypeData().i($c_Llex1dx_Mode$, "lex1dx.Mode$", ({
  c1: 1,
  ac: 1,
  b8: 1
}));
var $n_Llex1dx_Mode$;
function $m_Llex1dx_Mode$() {
  if ((!$n_Llex1dx_Mode$)) {
    $n_Llex1dx_Mode$ = new $c_Llex1dx_Mode$();
  }
  return $n_Llex1dx_Mode$;
}
/** @constructor */
function $c_Llex1dx_Options$() {
}
$p = $c_Llex1dx_Options$.prototype = new $h_O();
$p.constructor = $c_Llex1dx_Options$;
/** @constructor */
function $h_Llex1dx_Options$() {
}
$h_Llex1dx_Options$.prototype = $p;
$p.hH = (function(k) {
  if ((k < 1)) {
    return 4096;
  } else {
    var hi = (k >> 31);
    var lo = (k << 5);
    var hi$1 = (((k >>> 27) | 0) | (hi << 5));
    var capped = (((hi$1 === 0) ? (((-2147483648) ^ lo) > (-1)) : (hi$1 > 0)) ? 2147483647 : lo);
    return ((capped < 4096) ? 4096 : capped);
  }
});
var $d_Llex1dx_Options$ = new $TypeData().i($c_Llex1dx_Options$, "lex1dx.Options$", ({
  c3: 1,
  ac: 1,
  ao: 1
}));
var $n_Llex1dx_Options$;
function $m_Llex1dx_Options$() {
  if ((!$n_Llex1dx_Options$)) {
    $n_Llex1dx_Options$ = new $c_Llex1dx_Options$();
  }
  return $n_Llex1dx_Options$;
}
function $s_Llex1dx_Solver$__Wilber__Llex1dx_Solver() {
  $m_Llex1dx_Solver$();
  return $t_Llex1dx_Solver$__Wilber;
}
function $s_Llex1dx_Solver$__Ckmeans__Llex1dx_Solver() {
  $m_Llex1dx_Solver$();
  return $t_Llex1dx_Solver$__Ckmeans;
}
/** @constructor */
function $c_Llex1dx_Solver$() {
  $n_Llex1dx_Solver$ = this;
  $t_Llex1dx_Solver$__Wilber = new $c_Llex1dx_Solver$$anon$2("Wilber", 0);
  $t_Llex1dx_Solver$__Ckmeans = new $c_Llex1dx_Solver$$anon$2("Ckmeans", 1);
  $s_Llex1dx_Solver$__Wilber__Llex1dx_Solver();
  $s_Llex1dx_Solver$__Ckmeans__Llex1dx_Solver();
}
$p = $c_Llex1dx_Solver$.prototype = new $h_O();
$p.constructor = $c_Llex1dx_Solver$;
/** @constructor */
function $h_Llex1dx_Solver$() {
}
$h_Llex1dx_Solver$.prototype = $p;
var $d_Llex1dx_Solver$ = new $TypeData().i($c_Llex1dx_Solver$, "lex1dx.Solver$", ({
  c8: 1,
  ac: 1,
  b8: 1
}));
var $n_Llex1dx_Solver$;
function $m_Llex1dx_Solver$() {
  if ((!$n_Llex1dx_Solver$)) {
    $n_Llex1dx_Solver$ = new $c_Llex1dx_Solver$();
  }
  return $n_Llex1dx_Solver$;
}
/** @constructor */
function $c_s_Predef$() {
}
$p = $c_s_Predef$.prototype = new $h_s_LowPriorityImplicits();
$p.constructor = $c_s_Predef$;
/** @constructor */
function $h_s_Predef$() {
}
$h_s_Predef$.prototype = $p;
var $d_s_Predef$ = new $TypeData().i($c_s_Predef$, "scala.Predef$", ({
  cm: 1,
  ci: 1,
  cj: 1
}));
var $n_s_Predef$;
function $m_s_Predef$() {
  if ((!$n_s_Predef$)) {
    $n_s_Predef$ = new $c_s_Predef$();
  }
  return $n_s_Predef$;
}
function $f_s_Product2__productElement__I__O($thiz, n) {
  switch (n) {
    case 0: {
      return $thiz.Y;
      break;
    }
    case 1: {
      return $thiz.a0;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), (n + " is out of bounds (min 0, max 1)"));
    }
  }
}
function $f_s_Product3__productElement__I__O($thiz, n) {
  switch (n) {
    case 0: {
      return $thiz.cp;
      break;
    }
    case 1: {
      return $thiz.cq;
      break;
    }
    case 2: {
      return $thiz.cr;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), (n + " is out of bounds (min 0, max 2)"));
    }
  }
}
function $ct_sc_ClassTagIterableFactory$AnyIterableDelegate__sc_ClassTagIterableFactory__($thiz, delegate) {
  $thiz.eO = delegate;
  return $thiz;
}
/** @constructor */
function $c_sc_ClassTagIterableFactory$AnyIterableDelegate() {
  this.eO = null;
}
$p = $c_sc_ClassTagIterableFactory$AnyIterableDelegate.prototype = new $h_O();
$p.constructor = $c_sc_ClassTagIterableFactory$AnyIterableDelegate;
/** @constructor */
function $h_sc_ClassTagIterableFactory$AnyIterableDelegate() {
}
$h_sc_ClassTagIterableFactory$AnyIterableDelegate.prototype = $p;
$p.dr = (function(it) {
  return this.eO.i6(it, $m_s_reflect_ManifestFactory$AnyManifest$());
});
function $f_sc_Iterator__concat__F0__sc_Iterator($thiz, xs) {
  return new $c_sc_Iterator$ConcatIterator($thiz).hs(xs);
}
function $f_sc_Iterator__sliceIterator__I__I__sc_Iterator($thiz, from, until) {
  var lo = ((from > 0) ? from : 0);
  var rest = ((until < 0) ? (-1) : ((until <= lo) ? 0 : ((until - lo) | 0)));
  return ((rest === 0) ? $m_sc_Iterator$().Q : new $c_sc_Iterator$SliceIterator($thiz, lo, rest));
}
function $f_sc_Iterator__sameElements__sc_IterableOnce__Z($thiz, that) {
  var those = that.m();
  while (($thiz.g() && those.g())) {
    if ((!$m_sr_BoxesRunTime$().al($thiz.e(), those.e()))) {
      return false;
    }
  }
  return ($thiz.g() === those.g());
}
/** @constructor */
function $c_sc_Iterator$() {
  this.Q = null;
  $n_sc_Iterator$ = this;
  this.Q = new $c_sc_Iterator$$anon$19();
}
$p = $c_sc_Iterator$.prototype = new $h_O();
$p.constructor = $c_sc_Iterator$;
/** @constructor */
function $h_sc_Iterator$() {
}
$h_sc_Iterator$.prototype = $p;
var $d_sc_Iterator$ = new $TypeData().i($c_sc_Iterator$, "scala.collection.Iterator$", ({
  cJ: 1,
  a0: 1,
  a: 1
}));
var $n_sc_Iterator$;
function $m_sc_Iterator$() {
  if ((!$n_sc_Iterator$)) {
    $n_sc_Iterator$ = new $c_sc_Iterator$();
  }
  return $n_sc_Iterator$;
}
function $f_scm_Builder__sizeHint__sc_IterableOnce__I__V($thiz, coll, delta) {
  var x1 = coll.E();
  if ((x1 !== (-1))) {
    var that = ((x1 + delta) | 0);
    $thiz.ei(((that < 0) ? 0 : that));
  }
}
function $isArrayOf_s_math_ScalaNumber(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.dM)));
}
/** @constructor */
function $c_sr_AbstractFunction0_$$Lambda$a02b774b97db8234e08c6a02dd06557c99779855(f) {
  this.fO = null;
  this.fO = f;
}
$p = $c_sr_AbstractFunction0_$$Lambda$a02b774b97db8234e08c6a02dd06557c99779855.prototype = new $h_sr_AbstractFunction0();
$p.constructor = $c_sr_AbstractFunction0_$$Lambda$a02b774b97db8234e08c6a02dd06557c99779855;
/** @constructor */
function $h_sr_AbstractFunction0_$$Lambda$a02b774b97db8234e08c6a02dd06557c99779855() {
}
$h_sr_AbstractFunction0_$$Lambda$a02b774b97db8234e08c6a02dd06557c99779855.prototype = $p;
$p.f4 = (function() {
  return (0, this.fO)();
});
var $d_sr_AbstractFunction0_$$Lambda$a02b774b97db8234e08c6a02dd06557c99779855 = new $TypeData().i($c_sr_AbstractFunction0_$$Lambda$a02b774b97db8234e08c6a02dd06557c99779855, "scala.runtime.AbstractFunction0.$$Lambda$a02b774b97db8234e08c6a02dd06557c99779855", ({
  ec: 1,
  eb: 1,
  cf: 1
}));
/** @constructor */
function $c_sr_AbstractFunction1_$$Lambda$70e1780b84463d18653aacefee3ab989ac625f28(f) {
  this.fP = null;
  this.fP = f;
}
$p = $c_sr_AbstractFunction1_$$Lambda$70e1780b84463d18653aacefee3ab989ac625f28.prototype = new $h_sr_AbstractFunction1();
$p.constructor = $c_sr_AbstractFunction1_$$Lambda$70e1780b84463d18653aacefee3ab989ac625f28;
/** @constructor */
function $h_sr_AbstractFunction1_$$Lambda$70e1780b84463d18653aacefee3ab989ac625f28() {
}
$h_sr_AbstractFunction1_$$Lambda$70e1780b84463d18653aacefee3ab989ac625f28.prototype = $p;
$p.z = (function(x0) {
  return (0, this.fP)(x0);
});
var $d_sr_AbstractFunction1_$$Lambda$70e1780b84463d18653aacefee3ab989ac625f28 = new $TypeData().i($c_sr_AbstractFunction1_$$Lambda$70e1780b84463d18653aacefee3ab989ac625f28, "scala.runtime.AbstractFunction1.$$Lambda$70e1780b84463d18653aacefee3ab989ac625f28", ({
  ed: 1,
  bb: 1,
  f: 1
}));
/** @constructor */
function $c_sr_AbstractFunction2_$$Lambda$286cbfc6187197affcadc8465aaec93d6b7d20dc(f) {
  this.fQ = null;
  this.fQ = f;
}
$p = $c_sr_AbstractFunction2_$$Lambda$286cbfc6187197affcadc8465aaec93d6b7d20dc.prototype = new $h_sr_AbstractFunction2();
$p.constructor = $c_sr_AbstractFunction2_$$Lambda$286cbfc6187197affcadc8465aaec93d6b7d20dc;
/** @constructor */
function $h_sr_AbstractFunction2_$$Lambda$286cbfc6187197affcadc8465aaec93d6b7d20dc() {
}
$h_sr_AbstractFunction2_$$Lambda$286cbfc6187197affcadc8465aaec93d6b7d20dc.prototype = $p;
$p.cv = (function(x0, x1) {
  return (0, this.fQ)(x0, x1);
});
var $d_sr_AbstractFunction2_$$Lambda$286cbfc6187197affcadc8465aaec93d6b7d20dc = new $TypeData().i($c_sr_AbstractFunction2_$$Lambda$286cbfc6187197affcadc8465aaec93d6b7d20dc, "scala.runtime.AbstractFunction2.$$Lambda$286cbfc6187197affcadc8465aaec93d6b7d20dc", ({
  ef: 1,
  ee: 1,
  cg: 1
}));
var $d_sr_Nothing$ = new $TypeData().i(0, "scala.runtime.Nothing$", ({
  ei: 1,
  A: 1,
  a: 1
}));
/** @constructor */
function $c_sjsr_AnonFunction1() {
}
$p = $c_sjsr_AnonFunction1.prototype = new $h_sr_AbstractFunction1();
$p.constructor = $c_sjsr_AnonFunction1;
/** @constructor */
function $h_sjsr_AnonFunction1() {
}
$h_sjsr_AnonFunction1.prototype = $p;
/** @constructor */
function $c_Lgrade_Fit(cuts, violation) {
  this.aV = null;
  this.ce = 0;
  this.aV = cuts;
  this.ce = violation;
}
$p = $c_Lgrade_Fit.prototype = new $h_O();
$p.constructor = $c_Lgrade_Fit;
/** @constructor */
function $h_Lgrade_Fit() {
}
$h_Lgrade_Fit.prototype = $p;
$p.av = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.x = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().b(acc, $f_T__hashCode__I("Fit"));
  acc = $m_sr_Statics$().b(acc, $m_sr_Statics$().H(this.aV));
  acc = $m_sr_Statics$().b(acc, this.ce);
  return $m_sr_Statics$().o(acc, 2);
});
$p.p = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lgrade_Fit)) {
    if ((this.ce === x$0.ce)) {
      var x = this.aV;
      var x$2 = x$0.aV;
      return (x === x$2);
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.A = (function() {
  return $m_sr_ScalaRunTime$().cc(this);
});
$p.ad = (function() {
  return 2;
});
$p.af = (function() {
  return "Fit";
});
$p.ae = (function(n) {
  if ((n === 0)) {
    return this.aV;
  }
  if ((n === 1)) {
    return this.ce;
  }
  throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), ("" + n));
});
function $isArrayOf_Lgrade_Fit(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.ap)));
}
var $d_Lgrade_Fit = new $TypeData().i($c_Lgrade_Fit, "grade.Fit", ({
  ap: 1,
  d: 1,
  F: 1,
  a: 1
}));
/** @constructor */
function $c_Lgrade_Moment(weight, mean, sse) {
  this.aD = 0;
  this.b9 = 0.0;
  this.aM = 0.0;
  this.aD = weight;
  this.b9 = mean;
  this.aM = sse;
}
$p = $c_Lgrade_Moment.prototype = new $h_O();
$p.constructor = $c_Lgrade_Moment;
/** @constructor */
function $h_Lgrade_Moment() {
}
$h_Lgrade_Moment.prototype = $p;
$p.av = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.x = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().b(acc, $f_T__hashCode__I("Moment"));
  acc = $m_sr_Statics$().b(acc, this.aD);
  acc = $m_sr_Statics$().b(acc, $m_sr_Statics$().ak(this.b9));
  acc = $m_sr_Statics$().b(acc, $m_sr_Statics$().ak(this.aM));
  return $m_sr_Statics$().o(acc, 3);
});
$p.p = (function(x$0) {
  return ((this === x$0) || ((x$0 instanceof $c_Lgrade_Moment) && (((this.aD === x$0.aD) && (this.b9 === x$0.b9)) && (this.aM === x$0.aM))));
});
$p.A = (function() {
  return $m_sr_ScalaRunTime$().cc(this);
});
$p.ad = (function() {
  return 3;
});
$p.af = (function() {
  return "Moment";
});
$p.ae = (function(n) {
  switch (n) {
    case 0: {
      return this.aD;
      break;
    }
    case 1: {
      return this.b9;
      break;
    }
    case 2: {
      return this.aM;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), ("" + n));
    }
  }
});
$p.e6 = (function(other) {
  if ((this.aD === 0)) {
    return other;
  } else if ((other.aD === 0)) {
    return this;
  } else {
    var total = ((this.aD + other.aD) | 0);
    var delta = (other.b9 - this.b9);
    var rightShare = (other.aD / total);
    return new $c_Lgrade_Moment(total, (this.b9 + (rightShare * delta)), ((this.aM + other.aM) + ((delta * delta) * (this.aD * rightShare))));
  }
});
function $isArrayOf_Lgrade_Moment(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.aq)));
}
var $d_Lgrade_Moment = new $TypeData().i($c_Lgrade_Moment, "grade.Moment", ({
  aq: 1,
  d: 1,
  F: 1,
  a: 1
}));
/** @constructor */
function $c_Lgrade_Solution(fit, reference, status, referenceSource) {
  this.ci = null;
  this.cA = null;
  this.cC = null;
  this.cB = null;
  this.ci = fit;
  this.cA = reference;
  this.cC = status;
  this.cB = referenceSource;
}
$p = $c_Lgrade_Solution.prototype = new $h_O();
$p.constructor = $c_Lgrade_Solution;
/** @constructor */
function $h_Lgrade_Solution() {
}
$h_Lgrade_Solution.prototype = $p;
$p.av = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.x = (function() {
  return $m_s_util_hashing_MurmurHash3$().cy(this, (-889275714), false);
});
$p.p = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Lgrade_Solution)) {
    var x = this.ci;
    var x$2 = x$0.ci;
    if (((x === null) ? (x$2 === null) : x.p(x$2))) {
      var x$3 = this.cA;
      var x$4 = x$0.cA;
      var $x_1 = ((x$3 === null) ? (x$4 === null) : x$3.p(x$4));
    } else {
      var $x_1 = false;
    }
    if (($x_1 && (this.cC === x$0.cC))) {
      return (this.cB === x$0.cB);
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.A = (function() {
  return $m_sr_ScalaRunTime$().cc(this);
});
$p.ad = (function() {
  return 4;
});
$p.af = (function() {
  return "Solution";
});
$p.ae = (function(n) {
  switch (n) {
    case 0: {
      return this.ci;
      break;
    }
    case 1: {
      return this.cA;
      break;
    }
    case 2: {
      return this.cC;
      break;
    }
    case 3: {
      return this.cB;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), ("" + n));
    }
  }
});
function $isArrayOf_Lgrade_Solution(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.ar)));
}
var $d_Lgrade_Solution = new $TypeData().i($c_Lgrade_Solution, "grade.Solution", ({
  ar: 1,
  d: 1,
  F: 1,
  a: 1
}));
function $f_jl_Boolean__equals__O__Z($thiz, that) {
  return ($thiz === that);
}
function $f_jl_Boolean__hashCode__I($thiz) {
  return ($thiz ? 1231 : 1237);
}
function $f_jl_Boolean__toString__T($thiz) {
  return ("" + $thiz);
}
function $f_jl_Boolean__compareTo__O__I($thiz, o) {
  return (($thiz === o) ? 0 : ($thiz ? 1 : (-1)));
}
var $d_jl_Boolean = new $TypeData().i(0, "java.lang.Boolean", ({
  bk: 1,
  a: 1,
  O: 1,
  K: 1
}), ((x) => ((typeof x) === "boolean")));
function $f_jl_Character__hashCode__I($thiz) {
  return $thiz;
}
function $f_jl_Character__equals__O__Z($thiz, that) {
  return ((that instanceof $Char) && ($thiz === that.c));
}
function $f_jl_Character__toString__T($thiz) {
  return ("" + $cToS($thiz));
}
function $f_jl_Character__compareTo__O__I($thiz, o) {
  return (($thiz - o.c) | 0);
}
function $isArrayOf_jl_Character(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.as)));
}
var $d_jl_Character = new $TypeData().i(0, "java.lang.Character", ({
  as: 1,
  a: 1,
  O: 1,
  K: 1
}), ((x) => (x instanceof $Char)));
function $ct_jl_RuntimeException__T__($thiz, s) {
  $ct_jl_Throwable__T__jl_Throwable__Z__Z__($thiz, s, null, true, true);
  return $thiz;
}
class $c_jl_RuntimeException extends $c_jl_Exception {
}
var $d_jl_RuntimeException = new $TypeData().i($c_jl_RuntimeException, "java.lang.RuntimeException", ({
  E: 1,
  D: 1,
  A: 1,
  a: 1
}));
/** @constructor */
function $c_jl_StringBuilder() {
  this.F = null;
  this.F = "";
}
$p = $c_jl_StringBuilder.prototype = new $h_O();
$p.constructor = $c_jl_StringBuilder;
/** @constructor */
function $h_jl_StringBuilder() {
}
$h_jl_StringBuilder.prototype = $p;
$p.hd = (function(str) {
  var str$1 = $m_jl_String$().io(str, 0, str.a.length);
  this.F = (("" + this.F) + str$1);
  return this;
});
$p.A = (function() {
  return this.F;
});
$p.h = (function() {
  return this.F.length;
});
$p.gd = (function(index) {
  return this.F.charCodeAt(index);
});
var $d_jl_StringBuilder = new $TypeData().i($c_jl_StringBuilder, "java.lang.StringBuilder", ({
  bC: 1,
  ag: 1,
  bh: 1,
  a: 1
}));
/** @constructor */
function $c_ju_internal_GenericArrayOps$ByteArrayOps$() {
}
$p = $c_ju_internal_GenericArrayOps$ByteArrayOps$.prototype = new $h_O();
$p.constructor = $c_ju_internal_GenericArrayOps$ByteArrayOps$;
/** @constructor */
function $h_ju_internal_GenericArrayOps$ByteArrayOps$() {
}
$h_ju_internal_GenericArrayOps$ByteArrayOps$.prototype = $p;
$p.S = (function(o1, o2) {
  return (((o1 | 0) - (o2 | 0)) | 0);
});
$p.aL = (function(a, i, v) {
  var v$1 = (v | 0);
  a.a[i] = v$1;
});
$p.aa = (function(a, i) {
  return a.a[i];
});
var $d_ju_internal_GenericArrayOps$ByteArrayOps$ = new $TypeData().i($c_ju_internal_GenericArrayOps$ByteArrayOps$, "java.util.internal.GenericArrayOps$ByteArrayOps$", ({
  bM: 1,
  T: 1,
  Z: 1,
  C: 1
}));
var $n_ju_internal_GenericArrayOps$ByteArrayOps$;
function $m_ju_internal_GenericArrayOps$ByteArrayOps$() {
  if ((!$n_ju_internal_GenericArrayOps$ByteArrayOps$)) {
    $n_ju_internal_GenericArrayOps$ByteArrayOps$ = new $c_ju_internal_GenericArrayOps$ByteArrayOps$();
  }
  return $n_ju_internal_GenericArrayOps$ByteArrayOps$;
}
/** @constructor */
function $c_ju_internal_GenericArrayOps$CharArrayOps$() {
}
$p = $c_ju_internal_GenericArrayOps$CharArrayOps$.prototype = new $h_O();
$p.constructor = $c_ju_internal_GenericArrayOps$CharArrayOps$;
/** @constructor */
function $h_ju_internal_GenericArrayOps$CharArrayOps$() {
}
$h_ju_internal_GenericArrayOps$CharArrayOps$.prototype = $p;
$p.S = (function(o1, o2) {
  return (($uC(o1) - $uC(o2)) | 0);
});
$p.aL = (function(a, i, v) {
  var v$1 = $uC(v);
  a.a[i] = v$1;
});
$p.aa = (function(a, i) {
  return $bC(a.a[i]);
});
var $d_ju_internal_GenericArrayOps$CharArrayOps$ = new $TypeData().i($c_ju_internal_GenericArrayOps$CharArrayOps$, "java.util.internal.GenericArrayOps$CharArrayOps$", ({
  bN: 1,
  T: 1,
  Z: 1,
  C: 1
}));
var $n_ju_internal_GenericArrayOps$CharArrayOps$;
function $m_ju_internal_GenericArrayOps$CharArrayOps$() {
  if ((!$n_ju_internal_GenericArrayOps$CharArrayOps$)) {
    $n_ju_internal_GenericArrayOps$CharArrayOps$ = new $c_ju_internal_GenericArrayOps$CharArrayOps$();
  }
  return $n_ju_internal_GenericArrayOps$CharArrayOps$;
}
/** @constructor */
function $c_ju_internal_GenericArrayOps$DoubleArrayOps$() {
}
$p = $c_ju_internal_GenericArrayOps$DoubleArrayOps$.prototype = new $h_O();
$p.constructor = $c_ju_internal_GenericArrayOps$DoubleArrayOps$;
/** @constructor */
function $h_ju_internal_GenericArrayOps$DoubleArrayOps$() {
}
$h_ju_internal_GenericArrayOps$DoubleArrayOps$.prototype = $p;
$p.S = (function(o1, o2) {
  return $m_jl_Double$().f5((+o1), (+o2));
});
$p.aL = (function(a, i, v) {
  var v$1 = (+v);
  a.a[i] = v$1;
});
$p.aa = (function(a, i) {
  return a.a[i];
});
var $d_ju_internal_GenericArrayOps$DoubleArrayOps$ = new $TypeData().i($c_ju_internal_GenericArrayOps$DoubleArrayOps$, "java.util.internal.GenericArrayOps$DoubleArrayOps$", ({
  bO: 1,
  T: 1,
  Z: 1,
  C: 1
}));
var $n_ju_internal_GenericArrayOps$DoubleArrayOps$;
function $m_ju_internal_GenericArrayOps$DoubleArrayOps$() {
  if ((!$n_ju_internal_GenericArrayOps$DoubleArrayOps$)) {
    $n_ju_internal_GenericArrayOps$DoubleArrayOps$ = new $c_ju_internal_GenericArrayOps$DoubleArrayOps$();
  }
  return $n_ju_internal_GenericArrayOps$DoubleArrayOps$;
}
/** @constructor */
function $c_ju_internal_GenericArrayOps$IntArrayOps$() {
}
$p = $c_ju_internal_GenericArrayOps$IntArrayOps$.prototype = new $h_O();
$p.constructor = $c_ju_internal_GenericArrayOps$IntArrayOps$;
/** @constructor */
function $h_ju_internal_GenericArrayOps$IntArrayOps$() {
}
$h_ju_internal_GenericArrayOps$IntArrayOps$.prototype = $p;
$p.S = (function(o1, o2) {
  var x = (o1 | 0);
  var y = (o2 | 0);
  return ((x === y) ? 0 : ((x < y) ? (-1) : 1));
});
$p.aL = (function(a, i, v) {
  var v$1 = (v | 0);
  a.a[i] = v$1;
});
$p.aa = (function(a, i) {
  return a.a[i];
});
var $d_ju_internal_GenericArrayOps$IntArrayOps$ = new $TypeData().i($c_ju_internal_GenericArrayOps$IntArrayOps$, "java.util.internal.GenericArrayOps$IntArrayOps$", ({
  bP: 1,
  T: 1,
  Z: 1,
  C: 1
}));
var $n_ju_internal_GenericArrayOps$IntArrayOps$;
function $m_ju_internal_GenericArrayOps$IntArrayOps$() {
  if ((!$n_ju_internal_GenericArrayOps$IntArrayOps$)) {
    $n_ju_internal_GenericArrayOps$IntArrayOps$ = new $c_ju_internal_GenericArrayOps$IntArrayOps$();
  }
  return $n_ju_internal_GenericArrayOps$IntArrayOps$;
}
/** @constructor */
function $c_ju_internal_GenericArrayOps$LongArrayOps$() {
}
$p = $c_ju_internal_GenericArrayOps$LongArrayOps$.prototype = new $h_O();
$p.constructor = $c_ju_internal_GenericArrayOps$LongArrayOps$;
/** @constructor */
function $h_ju_internal_GenericArrayOps$LongArrayOps$() {
}
$h_ju_internal_GenericArrayOps$LongArrayOps$.prototype = $p;
$p.S = (function(o1, o2) {
  var t = $uJ(o1);
  var lo = t.c;
  var hi = t.d;
  var t$1 = $uJ(o2);
  return $m_RTLong$().dt(lo, hi, t$1.c, t$1.d);
});
$p.aL = (function(a, i, v) {
  var t = $uJ(v);
  var lo = t.c;
  var hi = t.d;
  a.a[i] = new $c_RTLong(lo, hi);
});
$p.aa = (function(a, i) {
  return a.a[i];
});
var $d_ju_internal_GenericArrayOps$LongArrayOps$ = new $TypeData().i($c_ju_internal_GenericArrayOps$LongArrayOps$, "java.util.internal.GenericArrayOps$LongArrayOps$", ({
  bQ: 1,
  T: 1,
  Z: 1,
  C: 1
}));
var $n_ju_internal_GenericArrayOps$LongArrayOps$;
function $m_ju_internal_GenericArrayOps$LongArrayOps$() {
  if ((!$n_ju_internal_GenericArrayOps$LongArrayOps$)) {
    $n_ju_internal_GenericArrayOps$LongArrayOps$ = new $c_ju_internal_GenericArrayOps$LongArrayOps$();
  }
  return $n_ju_internal_GenericArrayOps$LongArrayOps$;
}
/** @constructor */
function $c_ju_internal_GenericArrayOps$ShortArrayOps$() {
}
$p = $c_ju_internal_GenericArrayOps$ShortArrayOps$.prototype = new $h_O();
$p.constructor = $c_ju_internal_GenericArrayOps$ShortArrayOps$;
/** @constructor */
function $h_ju_internal_GenericArrayOps$ShortArrayOps$() {
}
$h_ju_internal_GenericArrayOps$ShortArrayOps$.prototype = $p;
$p.S = (function(o1, o2) {
  return (((o1 | 0) - (o2 | 0)) | 0);
});
$p.aL = (function(a, i, v) {
  var v$1 = (v | 0);
  a.a[i] = v$1;
});
$p.aa = (function(a, i) {
  return a.a[i];
});
var $d_ju_internal_GenericArrayOps$ShortArrayOps$ = new $TypeData().i($c_ju_internal_GenericArrayOps$ShortArrayOps$, "java.util.internal.GenericArrayOps$ShortArrayOps$", ({
  bS: 1,
  T: 1,
  Z: 1,
  C: 1
}));
var $n_ju_internal_GenericArrayOps$ShortArrayOps$;
function $m_ju_internal_GenericArrayOps$ShortArrayOps$() {
  if ((!$n_ju_internal_GenericArrayOps$ShortArrayOps$)) {
    $n_ju_internal_GenericArrayOps$ShortArrayOps$ = new $c_ju_internal_GenericArrayOps$ShortArrayOps$();
  }
  return $n_ju_internal_GenericArrayOps$ShortArrayOps$;
}
/** @constructor */
function $c_Llex1dx_Options(mode, tolerance, coarseGroups, sig, solver) {
  this.bp = null;
  this.ba = 0.0;
  this.aY = 0;
  this.aZ = 0;
  this.bN = null;
  this.bp = mode;
  this.ba = tolerance;
  this.aY = coarseGroups;
  this.aZ = sig;
  this.bN = solver;
}
$p = $c_Llex1dx_Options.prototype = new $h_O();
$p.constructor = $c_Llex1dx_Options;
/** @constructor */
function $h_Llex1dx_Options() {
}
$h_Llex1dx_Options.prototype = $p;
$p.av = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.x = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().b(acc, $f_T__hashCode__I("Options"));
  acc = $m_sr_Statics$().b(acc, $m_sr_Statics$().H(this.bp));
  acc = $m_sr_Statics$().b(acc, $m_sr_Statics$().ak(this.ba));
  acc = $m_sr_Statics$().b(acc, this.aY);
  acc = $m_sr_Statics$().b(acc, this.aZ);
  acc = $m_sr_Statics$().b(acc, $m_sr_Statics$().H(this.bN));
  return $m_sr_Statics$().o(acc, 5);
});
$p.p = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Llex1dx_Options)) {
    if ((((this.ba === x$0.ba) && (this.aY === x$0.aY)) && (this.aZ === x$0.aZ))) {
      var x = this.bp;
      var x$2 = x$0.bp;
      var $x_1 = (x === x$2);
    } else {
      var $x_1 = false;
    }
    if ($x_1) {
      var x$3 = this.bN;
      var x$4 = x$0.bN;
      return (x$3 === x$4);
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.A = (function() {
  return $m_sr_ScalaRunTime$().cc(this);
});
$p.ad = (function() {
  return 5;
});
$p.af = (function() {
  return "Options";
});
$p.ae = (function(n) {
  switch (n) {
    case 0: {
      return this.bp;
      break;
    }
    case 1: {
      return this.ba;
      break;
    }
    case 2: {
      return this.aY;
      break;
    }
    case 3: {
      return this.aZ;
      break;
    }
    case 4: {
      return this.bN;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), ("" + n));
    }
  }
});
function $isArrayOf_Llex1dx_Options(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.az)));
}
var $d_Llex1dx_Options = new $TypeData().i($c_Llex1dx_Options, "lex1dx.Options", ({
  az: 1,
  d: 1,
  F: 1,
  a: 1
}));
/** @constructor */
function $c_Llex1dx_Result(bounds, counts, means, upper, sse, D, Dprime, sig, sweeps, moves, presorted, solverUsed) {
  this.cl = null;
  this.cG = null;
  this.cH = null;
  this.cO = null;
  this.cM = 0.0;
  this.cE = 0;
  this.cF = 0;
  this.cK = 0;
  this.cN = 0;
  this.cI = 0;
  this.cJ = false;
  this.cL = null;
  this.cl = bounds;
  this.cG = counts;
  this.cH = means;
  this.cO = upper;
  this.cM = sse;
  this.cE = D;
  this.cF = Dprime;
  this.cK = sig;
  this.cN = sweeps;
  this.cI = moves;
  this.cJ = presorted;
  this.cL = solverUsed;
}
$p = $c_Llex1dx_Result.prototype = new $h_O();
$p.constructor = $c_Llex1dx_Result;
/** @constructor */
function $h_Llex1dx_Result() {
}
$h_Llex1dx_Result.prototype = $p;
$p.av = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.x = (function() {
  var acc = (-889275714);
  acc = $m_sr_Statics$().b(acc, $f_T__hashCode__I("Result"));
  acc = $m_sr_Statics$().b(acc, $m_sr_Statics$().H(this.cl));
  acc = $m_sr_Statics$().b(acc, $m_sr_Statics$().H(this.cG));
  acc = $m_sr_Statics$().b(acc, $m_sr_Statics$().H(this.cH));
  acc = $m_sr_Statics$().b(acc, $m_sr_Statics$().H(this.cO));
  acc = $m_sr_Statics$().b(acc, $m_sr_Statics$().ak(this.cM));
  acc = $m_sr_Statics$().b(acc, this.cE);
  acc = $m_sr_Statics$().b(acc, this.cF);
  acc = $m_sr_Statics$().b(acc, this.cK);
  acc = $m_sr_Statics$().b(acc, this.cN);
  acc = $m_sr_Statics$().b(acc, this.cI);
  acc = $m_sr_Statics$().b(acc, (this.cJ ? 1231 : 1237));
  acc = $m_sr_Statics$().b(acc, $m_sr_Statics$().H(this.cL));
  return $m_sr_Statics$().o(acc, 12);
});
$p.p = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Llex1dx_Result)) {
    if ((((((((this.cM === x$0.cM) && (this.cE === x$0.cE)) && (this.cF === x$0.cF)) && (this.cK === x$0.cK)) && (this.cN === x$0.cN)) && (this.cI === x$0.cI)) && (this.cJ === x$0.cJ))) {
      var x = this.cl;
      var x$2 = x$0.cl;
      var $x_4 = (x === x$2);
    } else {
      var $x_4 = false;
    }
    if ($x_4) {
      var x$3 = this.cG;
      var x$4 = x$0.cG;
      var $x_3 = (x$3 === x$4);
    } else {
      var $x_3 = false;
    }
    if ($x_3) {
      var x$5 = this.cH;
      var x$6 = x$0.cH;
      var $x_2 = (x$5 === x$6);
    } else {
      var $x_2 = false;
    }
    if ($x_2) {
      var x$7 = this.cO;
      var x$8 = x$0.cO;
      var $x_1 = (x$7 === x$8);
    } else {
      var $x_1 = false;
    }
    if ($x_1) {
      return (this.cL === x$0.cL);
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.A = (function() {
  return $m_sr_ScalaRunTime$().cc(this);
});
$p.ad = (function() {
  return 12;
});
$p.af = (function() {
  return "Result";
});
$p.ae = (function(n) {
  switch (n) {
    case 0: {
      return this.cl;
      break;
    }
    case 1: {
      return this.cG;
      break;
    }
    case 2: {
      return this.cH;
      break;
    }
    case 3: {
      return this.cO;
      break;
    }
    case 4: {
      return this.cM;
      break;
    }
    case 5: {
      return this.cE;
      break;
    }
    case 6: {
      return this.cF;
      break;
    }
    case 7: {
      return this.cK;
      break;
    }
    case 8: {
      return this.cN;
      break;
    }
    case 9: {
      return this.cI;
      break;
    }
    case 10: {
      return this.cJ;
      break;
    }
    case 11: {
      return this.cL;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), ("" + n));
    }
  }
});
function $isArrayOf_Llex1dx_Result(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.aA)));
}
var $d_Llex1dx_Result = new $TypeData().i($c_Llex1dx_Result, "lex1dx.Result", ({
  aA: 1,
  d: 1,
  F: 1,
  a: 1
}));
/** @constructor */
function $c_Llex1dx_SigGroup$Groups(start, mean, w) {
  this.bq = null;
  this.bO = null;
  this.aP = null;
  this.bq = start;
  this.bO = mean;
  this.aP = w;
}
$p = $c_Llex1dx_SigGroup$Groups.prototype = new $h_O();
$p.constructor = $c_Llex1dx_SigGroup$Groups;
/** @constructor */
function $h_Llex1dx_SigGroup$Groups() {
}
$h_Llex1dx_SigGroup$Groups.prototype = $p;
$p.av = (function() {
  return new $c_s_Product$$anon$1(this);
});
$p.x = (function() {
  return $m_s_util_hashing_MurmurHash3$().cy(this, (-889275714), false);
});
$p.p = (function(x$0) {
  if ((this === x$0)) {
    return true;
  } else if ((x$0 instanceof $c_Llex1dx_SigGroup$Groups)) {
    var x = this.bq;
    var x$2 = x$0.bq;
    if ((x === x$2)) {
      var x$3 = this.bO;
      var x$4 = x$0.bO;
      var $x_1 = (x$3 === x$4);
    } else {
      var $x_1 = false;
    }
    if ($x_1) {
      var x$5 = this.aP;
      var x$6 = x$0.aP;
      return (x$5 === x$6);
    } else {
      return false;
    }
  } else {
    return false;
  }
});
$p.A = (function() {
  return $m_sr_ScalaRunTime$().cc(this);
});
$p.ad = (function() {
  return 3;
});
$p.af = (function() {
  return "Groups";
});
$p.ae = (function(n) {
  switch (n) {
    case 0: {
      return this.bq;
      break;
    }
    case 1: {
      return this.bO;
      break;
    }
    case 2: {
      return this.aP;
      break;
    }
    default: {
      throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), ("" + n));
    }
  }
});
function $isArrayOf_Llex1dx_SigGroup$Groups(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.aB)));
}
var $d_Llex1dx_SigGroup$Groups = new $TypeData().i($c_Llex1dx_SigGroup$Groups, "lex1dx.SigGroup$Groups", ({
  aB: 1,
  d: 1,
  F: 1,
  a: 1
}));
/** @constructor */
function $c_sc_AbstractIterator() {
}
$p = $c_sc_AbstractIterator.prototype = new $h_O();
$p.constructor = $c_sc_AbstractIterator;
/** @constructor */
function $h_sc_AbstractIterator() {
}
$h_sc_AbstractIterator.prototype = $p;
$p.m = (function() {
  return this;
});
$p.cd = (function(n) {
  return this.dv(n, (-1));
});
$p.dv = (function(from, until) {
  return $f_sc_Iterator__sliceIterator__I__I__sc_Iterator(this, from, until);
});
$p.A = (function() {
  return "<iterator>";
});
$p.dp = (function(z, op) {
  return $f_sc_IterableOnceOps__foldLeft__O__F2__O(this, z, op);
});
$p.fe = (function(op) {
  return $f_sc_IterableOnceOps__reduceLeft__F2__O(this, op);
});
$p.ac = (function(xs, start, len) {
  return $f_sc_IterableOnceOps__copyToArray__O__I__I__I(this, xs, start, len);
});
$p.dl = (function(b, start, sep, end) {
  return $f_sc_IterableOnceOps__addString__scm_StringBuilder__T__T__T__scm_StringBuilder(this, b, start, sep, end);
});
$p.E = (function() {
  return (-1);
});
function $ct_sc_SeqFactory$Delegate__sc_SeqFactory__($thiz, delegate) {
  $thiz.eR = delegate;
  return $thiz;
}
/** @constructor */
function $c_sc_SeqFactory$Delegate() {
  this.eR = null;
}
$p = $c_sc_SeqFactory$Delegate.prototype = new $h_O();
$p.constructor = $c_sc_SeqFactory$Delegate;
/** @constructor */
function $h_sc_SeqFactory$Delegate() {
}
$h_sc_SeqFactory$Delegate.prototype = $p;
$p.gm = (function(it) {
  return this.eR.dr(it);
});
$p.dr = (function(source) {
  return this.gm(source);
});
function $f_sc_SeqOps__isEmpty__Z($thiz) {
  return ($thiz.b4(0) === 0);
}
function $f_sc_SeqOps__sameElements__sc_IterableOnce__Z($thiz, that) {
  var thisKnownSize = $thiz.E();
  if ((thisKnownSize !== (-1))) {
    var thatKnownSize = that.E();
    var $x_1 = ((thatKnownSize !== (-1)) && (thisKnownSize !== thatKnownSize));
  } else {
    var $x_1 = false;
  }
  if ((!$x_1)) {
    return $f_sc_Iterator__sameElements__sc_IterableOnce__Z($thiz.m(), that);
  } else {
    return false;
  }
}
function $f_sr_EnumValue__productElement__I__O($thiz, n) {
  throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), ("" + n));
}
/** @constructor */
function $c_sjsr_AnonFunction1_$$Lambda$3aa60c34ef08a878abffbf4628007cc68fa3c7ab(f) {
  this.fT = null;
  this.fT = f;
}
$p = $c_sjsr_AnonFunction1_$$Lambda$3aa60c34ef08a878abffbf4628007cc68fa3c7ab.prototype = new $h_sjsr_AnonFunction1();
$p.constructor = $c_sjsr_AnonFunction1_$$Lambda$3aa60c34ef08a878abffbf4628007cc68fa3c7ab;
/** @constructor */
function $h_sjsr_AnonFunction1_$$Lambda$3aa60c34ef08a878abffbf4628007cc68fa3c7ab() {
}
$h_sjsr_AnonFunction1_$$Lambda$3aa60c34ef08a878abffbf4628007cc68fa3c7ab.prototype = $p;
$p.z = (function(x0) {
  return (0, this.fT)(x0);
});
var $d_sjsr_AnonFunction1_$$Lambda$3aa60c34ef08a878abffbf4628007cc68fa3c7ab = new $TypeData().i($c_sjsr_AnonFunction1_$$Lambda$3aa60c34ef08a878abffbf4628007cc68fa3c7ab, "scala.scalajs.runtime.AnonFunction1.$$Lambda$3aa60c34ef08a878abffbf4628007cc68fa3c7ab", ({
  et: 1,
  es: 1,
  bb: 1,
  f: 1
}));
class $c_jl_ArithmeticException extends $c_jl_RuntimeException {
  constructor(s) {
    super();
    $ct_jl_Throwable__T__jl_Throwable__Z__Z__(this, s, null, true, true);
  }
}
var $d_jl_ArithmeticException = new $TypeData().i($c_jl_ArithmeticException, "java.lang.ArithmeticException", ({
  bi: 1,
  E: 1,
  D: 1,
  A: 1,
  a: 1
}));
function $f_jl_Byte__equals__O__Z($thiz, that) {
  return Object.is($thiz, that);
}
function $f_jl_Byte__hashCode__I($thiz) {
  return $thiz;
}
function $f_jl_Byte__toString__T($thiz) {
  return ("" + $thiz);
}
function $f_jl_Byte__compareTo__O__I($thiz, o) {
  return (($thiz - o) | 0);
}
var $d_jl_Byte = new $TypeData().i(0, "java.lang.Byte", ({
  bl: 1,
  S: 1,
  a: 1,
  O: 1,
  K: 1
}), ((x) => $isByte(x)));
function $isArrayOf_jl_ClassCastException(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bo)));
}
function $ct_jl_IllegalArgumentException__T__($thiz, s) {
  $ct_jl_Throwable__T__jl_Throwable__Z__Z__($thiz, s, null, true, true);
  return $thiz;
}
function $ct_jl_IllegalArgumentException__($thiz) {
  $ct_jl_Throwable__T__jl_Throwable__Z__Z__($thiz, null, null, true, true);
  return $thiz;
}
class $c_jl_IllegalArgumentException extends $c_jl_RuntimeException {
}
var $d_jl_IllegalArgumentException = new $TypeData().i($c_jl_IllegalArgumentException, "java.lang.IllegalArgumentException", ({
  au: 1,
  E: 1,
  D: 1,
  A: 1,
  a: 1
}));
class $c_jl_IllegalStateException extends $c_jl_RuntimeException {
  constructor(s) {
    super();
    $ct_jl_Throwable__T__jl_Throwable__Z__Z__(this, s, null, true, true);
  }
}
function $isArrayOf_jl_IllegalStateException(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.av)));
}
var $d_jl_IllegalStateException = new $TypeData().i($c_jl_IllegalStateException, "java.lang.IllegalStateException", ({
  av: 1,
  E: 1,
  D: 1,
  A: 1,
  a: 1
}));
function $ct_jl_IndexOutOfBoundsException__T__($thiz, s) {
  $ct_jl_Throwable__T__jl_Throwable__Z__Z__($thiz, s, null, true, true);
  return $thiz;
}
function $ct_jl_IndexOutOfBoundsException__($thiz) {
  $ct_jl_Throwable__T__jl_Throwable__Z__Z__($thiz, null, null, true, true);
  return $thiz;
}
class $c_jl_IndexOutOfBoundsException extends $c_jl_RuntimeException {
}
var $d_jl_IndexOutOfBoundsException = new $TypeData().i($c_jl_IndexOutOfBoundsException, "java.lang.IndexOutOfBoundsException", ({
  aw: 1,
  E: 1,
  D: 1,
  A: 1,
  a: 1
}));
class $c_jl_NegativeArraySizeException extends $c_jl_RuntimeException {
  constructor() {
    super();
    $ct_jl_Throwable__T__jl_Throwable__Z__Z__(this, null, null, true, true);
  }
}
var $d_jl_NegativeArraySizeException = new $TypeData().i($c_jl_NegativeArraySizeException, "java.lang.NegativeArraySizeException", ({
  bv: 1,
  E: 1,
  D: 1,
  A: 1,
  a: 1
}));
function $ct_jl_NullPointerException__T__($thiz, s) {
  $ct_jl_Throwable__T__jl_Throwable__Z__Z__($thiz, s, null, true, true);
  return $thiz;
}
function $ct_jl_NullPointerException__($thiz) {
  $ct_jl_Throwable__T__jl_Throwable__Z__Z__($thiz, null, null, true, true);
  return $thiz;
}
class $c_jl_NullPointerException extends $c_jl_RuntimeException {
}
var $d_jl_NullPointerException = new $TypeData().i($c_jl_NullPointerException, "java.lang.NullPointerException", ({
  bw: 1,
  E: 1,
  D: 1,
  A: 1,
  a: 1
}));
function $isArrayOf_jl_SecurityException(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.by)));
}
function $f_jl_Short__equals__O__Z($thiz, that) {
  return Object.is($thiz, that);
}
function $f_jl_Short__hashCode__I($thiz) {
  return $thiz;
}
function $f_jl_Short__toString__T($thiz) {
  return ("" + $thiz);
}
function $f_jl_Short__compareTo__O__I($thiz, o) {
  return (($thiz - o) | 0);
}
var $d_jl_Short = new $TypeData().i(0, "java.lang.Short", ({
  bz: 1,
  S: 1,
  a: 1,
  O: 1,
  K: 1
}), ((x) => $isShort(x)));
class $c_jl_UnsupportedOperationException extends $c_jl_RuntimeException {
  constructor(s) {
    super();
    $ct_jl_Throwable__T__jl_Throwable__Z__Z__(this, s, null, true, true);
  }
}
var $d_jl_UnsupportedOperationException = new $TypeData().i($c_jl_UnsupportedOperationException, "java.lang.UnsupportedOperationException", ({
  bF: 1,
  E: 1,
  D: 1,
  A: 1,
  a: 1
}));
class $c_ju_ConcurrentModificationException extends $c_jl_RuntimeException {
  constructor(s) {
    super();
    $ct_jl_Throwable__T__jl_Throwable__Z__Z__(this, s, null, true, true);
  }
}
var $d_ju_ConcurrentModificationException = new $TypeData().i($c_ju_ConcurrentModificationException, "java.util.ConcurrentModificationException", ({
  bK: 1,
  E: 1,
  D: 1,
  A: 1,
  a: 1
}));
function $ct_ju_NoSuchElementException__T__($thiz, s) {
  $ct_jl_Throwable__T__jl_Throwable__Z__Z__($thiz, s, null, true, true);
  return $thiz;
}
function $ct_ju_NoSuchElementException__($thiz) {
  $ct_jl_Throwable__T__jl_Throwable__Z__Z__($thiz, null, null, true, true);
  return $thiz;
}
class $c_ju_NoSuchElementException extends $c_jl_RuntimeException {
}
var $d_ju_NoSuchElementException = new $TypeData().i($c_ju_NoSuchElementException, "java.util.NoSuchElementException", ({
  bL: 1,
  E: 1,
  D: 1,
  A: 1,
  a: 1
}));
/** @constructor */
function $c_Llex1dx_Mode() {
}
$p = $c_Llex1dx_Mode.prototype = new $h_O();
$p.constructor = $c_Llex1dx_Mode;
/** @constructor */
function $h_Llex1dx_Mode() {
}
$h_Llex1dx_Mode.prototype = $p;
$p.av = (function() {
  return new $c_s_Product$$anon$1(this);
});
/** @constructor */
function $c_Llex1dx_Solver() {
}
$p = $c_Llex1dx_Solver.prototype = new $h_O();
$p.constructor = $c_Llex1dx_Solver;
/** @constructor */
function $h_Llex1dx_Solver() {
}
$h_Llex1dx_Solver.prototype = $p;
$p.av = (function() {
  return new $c_s_Product$$anon$1(this);
});
function $p_s_MatchError__objString$lzycompute__T($thiz) {
  if ((!$thiz.eD)) {
    $thiz.eE = (($thiz.dT === null) ? "null" : $p_s_MatchError__liftedTree1$1__T($thiz));
    $thiz.eD = true;
  }
  return $thiz.eE;
}
function $p_s_MatchError__objString__T($thiz) {
  return ((!$thiz.eD) ? $p_s_MatchError__objString$lzycompute__T($thiz) : $thiz.eE);
}
function $p_s_MatchError__ofClass$1__T($thiz) {
  var this$1 = $thiz.dT;
  return ("of class " + $objectClassName(this$1));
}
function $p_s_MatchError__liftedTree1$1__T($thiz) {
  try {
    return ((($thiz.dT + " (") + $p_s_MatchError__ofClass$1__T($thiz)) + ")");
  } catch (e) {
    return ("an instance " + $p_s_MatchError__ofClass$1__T($thiz));
  }
}
class $c_s_MatchError extends $c_jl_RuntimeException {
  constructor(obj) {
    super();
    this.eE = null;
    this.dT = null;
    this.eD = false;
    this.dT = obj;
    $ct_jl_Throwable__T__jl_Throwable__Z__Z__(this, null, null, true, true);
  }
  e9() {
    return $p_s_MatchError__objString__T(this);
  }
}
var $d_s_MatchError = new $TypeData().i($c_s_MatchError, "scala.MatchError", ({
  ck: 1,
  E: 1,
  D: 1,
  A: 1,
  a: 1
}));
/** @constructor */
function $c_s_Option() {
}
$p = $c_s_Option.prototype = new $h_O();
$p.constructor = $c_s_Option;
/** @constructor */
function $h_s_Option() {
}
$h_s_Option.prototype = $p;
$p.P = (function() {
  return (this === $m_s_None$());
});
$p.E = (function() {
  return (this.P() ? 0 : 1);
});
$p.m = (function() {
  return (this.P() ? $m_sc_Iterator$().Q : new $c_sc_Iterator$$anon$20(this.ds()));
});
/** @constructor */
function $c_s_Product$$anon$1(outer) {
  this.cP = 0;
  this.fw = 0;
  this.fv = null;
  this.fv = outer;
  this.cP = 0;
  this.fw = outer.ad();
}
$p = $c_s_Product$$anon$1.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_s_Product$$anon$1;
/** @constructor */
function $h_s_Product$$anon$1() {
}
$h_s_Product$$anon$1.prototype = $p;
$p.g = (function() {
  return (this.cP < this.fw);
});
$p.e = (function() {
  var result = this.fv.ae(this.cP);
  this.cP = ((1 + this.cP) | 0);
  return result;
});
var $d_s_Product$$anon$1 = new $TypeData().i($c_s_Product$$anon$1, "scala.Product$$anon$1", ({
  cn: 1,
  l: 1,
  o: 1,
  b: 1,
  c: 1
}));
/** @constructor */
function $c_T2(_1, _2) {
  this.Y = null;
  this.a0 = null;
  this.Y = _1;
  this.a0 = _2;
}
$p = $c_T2.prototype = new $h_O();
$p.constructor = $c_T2;
/** @constructor */
function $h_T2() {
}
$h_T2.prototype = $p;
$p.ad = (function() {
  return 2;
});
$p.ae = (function(n) {
  return $f_s_Product2__productElement__I__O(this, n);
});
$p.A = (function() {
  return (((("(" + this.Y) + ",") + this.a0) + ")");
});
$p.af = (function() {
  return "Tuple2";
});
$p.av = (function() {
  return new $c_sr_ScalaRunTime$$anon$1(this);
});
$p.x = (function() {
  return $m_s_util_hashing_MurmurHash3$().cy(this, (-889275714), false);
});
$p.p = (function(x$1) {
  return ((this === x$1) || ((x$1 instanceof $c_T2) && ($m_sr_BoxesRunTime$().al(this.Y, x$1.Y) && $m_sr_BoxesRunTime$().al(this.a0, x$1.a0))));
});
function $isArrayOf_T2(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.aF)));
}
var $d_T2 = new $TypeData().i($c_T2, "scala.Tuple2", ({
  aF: 1,
  co: 1,
  F: 1,
  d: 1,
  a: 1
}));
/** @constructor */
function $c_T3(_1, _2, _3) {
  this.cp = null;
  this.cq = null;
  this.cr = null;
  this.cp = _1;
  this.cq = _2;
  this.cr = _3;
}
$p = $c_T3.prototype = new $h_O();
$p.constructor = $c_T3;
/** @constructor */
function $h_T3() {
}
$h_T3.prototype = $p;
$p.ad = (function() {
  return 3;
});
$p.ae = (function(n) {
  return $f_s_Product3__productElement__I__O(this, n);
});
$p.A = (function() {
  return (((((("(" + this.cp) + ",") + this.cq) + ",") + this.cr) + ")");
});
$p.af = (function() {
  return "Tuple3";
});
$p.av = (function() {
  return new $c_sr_ScalaRunTime$$anon$1(this);
});
$p.x = (function() {
  return $m_s_util_hashing_MurmurHash3$().cy(this, (-889275714), false);
});
$p.p = (function(x$1) {
  return ((this === x$1) || ((x$1 instanceof $c_T3) && ($m_sr_BoxesRunTime$().al(this.cp, x$1.cp) && ($m_sr_BoxesRunTime$().al(this.cq, x$1.cq) && $m_sr_BoxesRunTime$().al(this.cr, x$1.cr)))));
});
function $isArrayOf_T3(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.aG)));
}
var $d_T3 = new $TypeData().i($c_T3, "scala.Tuple3", ({
  aG: 1,
  cp: 1,
  F: 1,
  d: 1,
  a: 1
}));
/** @constructor */
function $c_sc_ClassTagSeqFactory$AnySeqDelegate(delegate) {
  this.eO = null;
  $ct_sc_ClassTagIterableFactory$AnyIterableDelegate__sc_ClassTagIterableFactory__(this, delegate);
}
$p = $c_sc_ClassTagSeqFactory$AnySeqDelegate.prototype = new $h_sc_ClassTagIterableFactory$AnyIterableDelegate();
$p.constructor = $c_sc_ClassTagSeqFactory$AnySeqDelegate;
/** @constructor */
function $h_sc_ClassTagSeqFactory$AnySeqDelegate() {
}
$h_sc_ClassTagSeqFactory$AnySeqDelegate.prototype = $p;
var $d_sc_ClassTagSeqFactory$AnySeqDelegate = new $TypeData().i($c_sc_ClassTagSeqFactory$AnySeqDelegate, "scala.collection.ClassTagSeqFactory$AnySeqDelegate", ({
  cG: 1,
  cE: 1,
  a0: 1,
  a: 1,
  a4: 1
}));
function $f_sc_IndexedSeqOps__last__O($thiz) {
  if ((!$thiz.P())) {
    return $thiz.l((((-1) + $thiz.h()) | 0));
  } else {
    throw $ct_ju_NoSuchElementException__T__(new $c_ju_NoSuchElementException(), ("last of empty " + ($is_sc_IndexedSeq($thiz) ? $thiz.aS() : $thiz.A())));
  }
}
function $f_sc_Iterable__toString__T($thiz) {
  return $f_sc_IterableOnceOps__mkString__T__T__T__T($thiz, ($thiz.aS() + "("), ", ", ")");
}
function $is_sc_Iterable(obj) {
  return (!(!((obj && obj.$classData) && obj.$classData.n.e)));
}
function $isArrayOf_sc_Iterable(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.e)));
}
/** @constructor */
function $c_sc_Iterator$$anon$19() {
}
$p = $c_sc_Iterator$$anon$19.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sc_Iterator$$anon$19;
/** @constructor */
function $h_sc_Iterator$$anon$19() {
}
$h_sc_Iterator$$anon$19.prototype = $p;
$p.g = (function() {
  return false;
});
$p.ip = (function() {
  throw $ct_ju_NoSuchElementException__T__(new $c_ju_NoSuchElementException(), "next on empty iterator");
});
$p.E = (function() {
  return 0;
});
$p.dv = (function(from, until) {
  return this;
});
$p.e = (function() {
  this.ip();
});
var $d_sc_Iterator$$anon$19 = new $TypeData().i($c_sc_Iterator$$anon$19, "scala.collection.Iterator$$anon$19", ({
  cK: 1,
  l: 1,
  o: 1,
  b: 1,
  c: 1
}));
/** @constructor */
function $c_sc_Iterator$$anon$20(a$1) {
  this.cQ = false;
  this.fA = null;
  this.fA = a$1;
  this.cQ = false;
}
$p = $c_sc_Iterator$$anon$20.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sc_Iterator$$anon$20;
/** @constructor */
function $h_sc_Iterator$$anon$20() {
}
$h_sc_Iterator$$anon$20.prototype = $p;
$p.g = (function() {
  return (!this.cQ);
});
$p.e = (function() {
  if (this.cQ) {
    return $m_sc_Iterator$().Q.e();
  } else {
    this.cQ = true;
    return this.fA;
  }
});
$p.dv = (function(from, until) {
  return (((this.cQ || (from > 0)) || (until === 0)) ? $m_sc_Iterator$().Q : this);
});
var $d_sc_Iterator$$anon$20 = new $TypeData().i($c_sc_Iterator$$anon$20, "scala.collection.Iterator$$anon$20", ({
  cL: 1,
  l: 1,
  o: 1,
  b: 1,
  c: 1
}));
/** @constructor */
function $c_sc_Iterator$$anon$8(outer, f$1) {
  this.fD = null;
  this.dU = false;
  this.fC = null;
  this.eQ = null;
  this.fB = null;
  this.eQ = outer;
  this.fB = f$1;
  this.fD = $ct_scm_HashSet__(new $c_scm_HashSet());
  this.dU = false;
}
$p = $c_sc_Iterator$$anon$8.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sc_Iterator$$anon$8;
/** @constructor */
function $h_sc_Iterator$$anon$8() {
}
$h_sc_Iterator$$anon$8.prototype = $p;
$p.g = (function() {
  while (true) {
    if (this.dU) {
      return true;
    } else if (this.eQ.g()) {
      var a = this.eQ.e();
      if (this.fD.f1(this.fB.z(a))) {
        this.fC = a;
        this.dU = true;
        return true;
      }
    } else {
      return false;
    }
  }
});
$p.e = (function() {
  if (this.g()) {
    this.dU = false;
    return this.fC;
  } else {
    return $m_sc_Iterator$().Q.e();
  }
});
var $d_sc_Iterator$$anon$8 = new $TypeData().i($c_sc_Iterator$$anon$8, "scala.collection.Iterator$$anon$8", ({
  cM: 1,
  l: 1,
  o: 1,
  b: 1,
  c: 1
}));
/** @constructor */
function $c_sc_Iterator$$anon$9(outer, f$2) {
  this.dV = null;
  this.fE = null;
  this.dV = outer;
  this.fE = f$2;
}
$p = $c_sc_Iterator$$anon$9.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sc_Iterator$$anon$9;
/** @constructor */
function $h_sc_Iterator$$anon$9() {
}
$h_sc_Iterator$$anon$9.prototype = $p;
$p.E = (function() {
  return this.dV.E();
});
$p.g = (function() {
  return this.dV.g();
});
$p.e = (function() {
  return this.fE.z(this.dV.e());
});
var $d_sc_Iterator$$anon$9 = new $TypeData().i($c_sc_Iterator$$anon$9, "scala.collection.Iterator$$anon$9", ({
  cN: 1,
  l: 1,
  o: 1,
  b: 1,
  c: 1
}));
function $p_sc_Iterator$ConcatIterator__merge$1__V($thiz) {
  while (true) {
    if (($thiz.aq instanceof $c_sc_Iterator$ConcatIterator)) {
      var c = $thiz.aq;
      $thiz.aq = c.aq;
      $thiz.bs = c.bs;
      if ((c.aI !== null)) {
        if (($thiz.aH === null)) {
          $thiz.aH = c.aH;
        }
        c.aH.cR = $thiz.aI;
        $thiz.aI = c.aI;
      }
      continue;
    }
    return (void 0);
  }
}
function $p_sc_Iterator$ConcatIterator__advance$1__Z($thiz) {
  while (true) {
    if (($thiz.aI === null)) {
      $thiz.aq = null;
      $thiz.aH = null;
      return false;
    } else {
      $thiz.aq = $thiz.aI.id();
      if (($thiz.aH === $thiz.aI)) {
        $thiz.aH = $thiz.aH.cR;
      }
      $thiz.aI = $thiz.aI.cR;
      $p_sc_Iterator$ConcatIterator__merge$1__V($thiz);
      if ($thiz.bs) {
        return true;
      } else if ((($thiz.aq !== null) && $thiz.aq.g())) {
        $thiz.bs = true;
        return true;
      }
    }
  }
}
/** @constructor */
function $c_sc_Iterator$ConcatIterator(current) {
  this.aq = null;
  this.aI = null;
  this.aH = null;
  this.bs = false;
  this.aq = current;
  this.aI = null;
  this.aH = null;
  this.bs = false;
}
$p = $c_sc_Iterator$ConcatIterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sc_Iterator$ConcatIterator;
/** @constructor */
function $h_sc_Iterator$ConcatIterator() {
}
$h_sc_Iterator$ConcatIterator.prototype = $p;
$p.g = (function() {
  if (this.bs) {
    return true;
  } else if ((this.aq !== null)) {
    if (this.aq.g()) {
      this.bs = true;
      return true;
    } else {
      return $p_sc_Iterator$ConcatIterator__advance$1__Z(this);
    }
  } else {
    return false;
  }
});
$p.e = (function() {
  if (this.g()) {
    this.bs = false;
    return this.aq.e();
  } else {
    return $m_sc_Iterator$().Q.e();
  }
});
$p.hs = (function(that) {
  var c = new $c_sc_Iterator$ConcatIteratorCell(that, null);
  if ((this.aI === null)) {
    this.aI = c;
    this.aH = c;
  } else {
    this.aH.cR = c;
    this.aH = c;
  }
  if ((this.aq === null)) {
    this.aq = $m_sc_Iterator$().Q;
  }
  return this;
});
function $isArrayOf_sc_Iterator$ConcatIterator(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.aL)));
}
var $d_sc_Iterator$ConcatIterator = new $TypeData().i($c_sc_Iterator$ConcatIterator, "scala.collection.Iterator$ConcatIterator", ({
  aL: 1,
  l: 1,
  o: 1,
  b: 1,
  c: 1
}));
function $p_sc_Iterator$SliceIterator__skip__V($thiz) {
  while (($thiz.bc > 0)) {
    if ($thiz.bt.g()) {
      $thiz.bt.e();
      $thiz.bc = (((-1) + $thiz.bc) | 0);
    } else {
      $thiz.bc = 0;
    }
  }
}
function $p_sc_Iterator$SliceIterator__adjustedBound$1__I__I($thiz, lo$1) {
  if (($thiz.aA < 0)) {
    return (-1);
  } else {
    var that = (($thiz.aA - lo$1) | 0);
    return ((that < 0) ? 0 : that);
  }
}
/** @constructor */
function $c_sc_Iterator$SliceIterator(underlying, start, limit) {
  this.bt = null;
  this.aA = 0;
  this.bc = 0;
  this.bt = underlying;
  this.aA = limit;
  this.bc = start;
}
$p = $c_sc_Iterator$SliceIterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sc_Iterator$SliceIterator;
/** @constructor */
function $h_sc_Iterator$SliceIterator() {
}
$h_sc_Iterator$SliceIterator.prototype = $p;
$p.E = (function() {
  var size = this.bt.E();
  if ((size < 0)) {
    return (-1);
  } else {
    var that = ((size - this.bc) | 0);
    var dropSize = ((that < 0) ? 0 : that);
    if ((this.aA < 0)) {
      return dropSize;
    } else {
      var x = this.aA;
      return ((x < dropSize) ? x : dropSize);
    }
  }
});
$p.g = (function() {
  $p_sc_Iterator$SliceIterator__skip__V(this);
  return ((this.aA !== 0) && this.bt.g());
});
$p.e = (function() {
  $p_sc_Iterator$SliceIterator__skip__V(this);
  if ((this.aA > 0)) {
    this.aA = (((-1) + this.aA) | 0);
    return this.bt.e();
  } else {
    return ((this.aA < 0) ? this.bt.e() : $m_sc_Iterator$().Q.e());
  }
});
$p.dv = (function(from, until) {
  var lo = ((from > 0) ? from : 0);
  if ((until < 0)) {
    var rest = $p_sc_Iterator$SliceIterator__adjustedBound$1__I__I(this, lo);
  } else if ((until <= lo)) {
    var rest = 0;
  } else if ((this.aA < 0)) {
    var rest = ((until - lo) | 0);
  } else {
    var x = $p_sc_Iterator$SliceIterator__adjustedBound$1__I__I(this, lo);
    var that = ((until - lo) | 0);
    var rest = ((x < that) ? x : that);
  }
  var sum = ((this.bc + lo) | 0);
  if ((rest === 0)) {
    return $m_sc_Iterator$().Q;
  } else if ((sum < 0)) {
    this.bc = 2147483647;
    this.aA = 0;
    return $f_sc_Iterator__concat__F0__sc_Iterator(this, new $c_sr_AbstractFunction0_$$Lambda$a02b774b97db8234e08c6a02dd06557c99779855((() => new $c_sc_Iterator$SliceIterator(this.bt, (((-2147483647) + sum) | 0), rest))));
  } else {
    this.bc = sum;
    this.aA = rest;
    return this;
  }
});
var $d_sc_Iterator$SliceIterator = new $TypeData().i($c_sc_Iterator$SliceIterator, "scala.collection.Iterator$SliceIterator", ({
  cP: 1,
  l: 1,
  o: 1,
  b: 1,
  c: 1
}));
function $f_sc_LinearSeqOps__apply__I__O($thiz, n) {
  if ((n < 0)) {
    throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), ("" + n));
  }
  var skipped = $thiz.hM(n);
  if (skipped.P()) {
    throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), ("" + n));
  }
  return skipped.bJ();
}
function $f_sc_LinearSeqOps__foldLeft__O__F2__O($thiz, z, op) {
  var acc = z;
  var these = $thiz;
  while ((!these.P())) {
    acc = op.cv(acc, these.bJ());
    these = these.b5();
  }
  return acc;
}
function $f_sc_LinearSeqOps__sameElements__sc_IterableOnce__Z($thiz, that) {
  return ($is_sc_LinearSeq(that) ? $p_sc_LinearSeqOps__linearSeqEq$1__sc_LinearSeq__sc_LinearSeq__Z($thiz, $thiz, that) : $f_sc_SeqOps__sameElements__sc_IterableOnce__Z($thiz, that));
}
function $p_sc_LinearSeqOps__linearSeqEq$1__sc_LinearSeq__sc_LinearSeq__Z($thiz, a, b) {
  while (true) {
    if ((a === b)) {
      return true;
    } else if ((((!a.P()) && (!b.P())) && $m_sr_BoxesRunTime$().al(a.bJ(), b.bJ()))) {
      var temp$a = a.b5();
      var temp$b = b.b5();
      a = temp$a;
      b = temp$b;
    } else {
      return (a.P() && b.P());
    }
  }
}
function $ps_sci_Vector$__liftedTree1$1__I() {
  try {
    return $m_jl_Integer$().iC($m_jl_System$SystemProperties$().go("scala.collection.immutable.Vector.defaultApplyPreferredMaxLength", "250"), 10);
  } catch (e) {
    if (false) {
      return 250;
    } else {
      throw e;
    }
  }
}
/** @constructor */
function $c_sci_Vector$() {
  this.fH = 0;
  this.fI = null;
  $n_sci_Vector$ = this;
  this.fH = $ps_sci_Vector$__liftedTree1$1__I();
  this.fI = new $c_sci_NewVectorIterator($m_sci_Vector0$(), 0, 0);
}
$p = $c_sci_Vector$.prototype = new $h_O();
$p.constructor = $c_sci_Vector$;
/** @constructor */
function $h_sci_Vector$() {
}
$h_sci_Vector$.prototype = $p;
$p.gn = (function(it) {
  if ((it instanceof $c_sci_Vector)) {
    return it;
  } else {
    var knownSize = it.E();
    if ((knownSize === 0)) {
      return $m_sci_Vector0$();
    } else if (((knownSize > 0) && (knownSize <= 32))) {
      matchEnd5: {
        var $x_1;
        if ((it instanceof $c_sci_ArraySeq$ofRef)) {
          var x = it.hP().a8();
          if (((x !== null) && (x === $d_O.l()))) {
            var $x_1 = it.b0;
            break matchEnd5;
          }
        }
        if ($is_sci_Iterable(it)) {
          var a1 = new $ac_O(knownSize);
          it.ac(a1, 0, 2147483647);
          var $x_1 = a1;
          break matchEnd5;
        }
        var a1$2 = new $ac_O(knownSize);
        it.m().ac(a1$2, 0, 2147483647);
        var $x_1 = a1$2;
      }
      return new $c_sci_Vector1($x_1);
    } else {
      return new $c_sci_VectorBuilder().fW(it).gz();
    }
  }
});
$p.dr = (function(source) {
  return this.gn(source);
});
var $d_sci_Vector$ = new $TypeData().i($c_sci_Vector$, "scala.collection.immutable.Vector$", ({
  d7: 1,
  aj: 1,
  a4: 1,
  a0: 1,
  a: 1
}));
var $n_sci_Vector$;
function $m_sci_Vector$() {
  if ((!$n_sci_Vector$)) {
    $n_sci_Vector$ = new $c_sci_Vector$();
  }
  return $n_sci_Vector$;
}
function $p_sci_VectorBuilder__leftAlignPrefix__V($thiz) {
  var a = null;
  var aParent = null;
  if (($thiz.y >= 6)) {
    a = $thiz.a1;
    var i = (($thiz.u >>> 25) | 0);
    if ((i > 0)) {
      var src = a;
      var dest = a;
      var length = ((64 - i) | 0);
      src.j(i, dest, 0, length);
    }
    var newOffset = (($thiz.u % 33554432) | 0);
    $thiz.n = (($thiz.n - (($thiz.u - newOffset) | 0)) | 0);
    $thiz.u = newOffset;
    if (((($thiz.n >>> 25) | 0) === 0)) {
      $thiz.y = 5;
    }
    aParent = a;
    a = a.a[0];
  }
  if (($thiz.y >= 5)) {
    if ((a === null)) {
      a = $thiz.J;
    }
    var i$2 = (31 & (($thiz.u >>> 20) | 0));
    if (($thiz.y === 5)) {
      if ((i$2 > 0)) {
        var src$1 = a;
        var dest$1 = a;
        var length$1 = ((32 - i$2) | 0);
        src$1.j(i$2, dest$1, 0, length$1);
      }
      $thiz.J = a;
      var newOffset$1 = (($thiz.u % 1048576) | 0);
      $thiz.n = (($thiz.n - (($thiz.u - newOffset$1) | 0)) | 0);
      $thiz.u = newOffset$1;
      if (((($thiz.n >>> 20) | 0) === 0)) {
        $thiz.y = 4;
      }
    } else {
      if ((i$2 > 0)) {
        a = $m_ju_Arrays$().N(a, i$2, 32);
      }
      aParent.a[0] = a;
    }
    aParent = a;
    a = a.a[0];
  }
  if (($thiz.y >= 4)) {
    if ((a === null)) {
      a = $thiz.D;
    }
    var i$3 = (31 & (($thiz.u >>> 15) | 0));
    if (($thiz.y === 4)) {
      if ((i$3 > 0)) {
        var src$2 = a;
        var dest$2 = a;
        var length$2 = ((32 - i$3) | 0);
        src$2.j(i$3, dest$2, 0, length$2);
      }
      $thiz.D = a;
      var newOffset$2 = (($thiz.u % 32768) | 0);
      $thiz.n = (($thiz.n - (($thiz.u - newOffset$2) | 0)) | 0);
      $thiz.u = newOffset$2;
      if (((($thiz.n >>> 15) | 0) === 0)) {
        $thiz.y = 3;
      }
    } else {
      if ((i$3 > 0)) {
        a = $m_ju_Arrays$().N(a, i$3, 32);
      }
      aParent.a[0] = a;
    }
    aParent = a;
    a = a.a[0];
  }
  if (($thiz.y >= 3)) {
    if ((a === null)) {
      a = $thiz.v;
    }
    var i$4 = (31 & (($thiz.u >>> 10) | 0));
    if (($thiz.y === 3)) {
      if ((i$4 > 0)) {
        var src$3 = a;
        var dest$3 = a;
        var length$3 = ((32 - i$4) | 0);
        src$3.j(i$4, dest$3, 0, length$3);
      }
      $thiz.v = a;
      var newOffset$3 = (($thiz.u % 1024) | 0);
      $thiz.n = (($thiz.n - (($thiz.u - newOffset$3) | 0)) | 0);
      $thiz.u = newOffset$3;
      if (((($thiz.n >>> 10) | 0) === 0)) {
        $thiz.y = 2;
      }
    } else {
      if ((i$4 > 0)) {
        a = $m_ju_Arrays$().N(a, i$4, 32);
      }
      aParent.a[0] = a;
    }
    aParent = a;
    a = a.a[0];
  }
  if (($thiz.y >= 2)) {
    if ((a === null)) {
      a = $thiz.q;
    }
    var i$5 = (31 & (($thiz.u >>> 5) | 0));
    if (($thiz.y === 2)) {
      if ((i$5 > 0)) {
        var src$4 = a;
        var dest$4 = a;
        var length$4 = ((32 - i$5) | 0);
        src$4.j(i$5, dest$4, 0, length$4);
      }
      $thiz.q = a;
      var newOffset$4 = (($thiz.u % 32) | 0);
      $thiz.n = (($thiz.n - (($thiz.u - newOffset$4) | 0)) | 0);
      $thiz.u = newOffset$4;
      if (((($thiz.n >>> 5) | 0) === 0)) {
        $thiz.y = 1;
      }
    } else {
      if ((i$5 > 0)) {
        a = $m_ju_Arrays$().N(a, i$5, 32);
      }
      aParent.a[0] = a;
    }
    aParent = a;
    a = a.a[0];
  }
  if (($thiz.y >= 1)) {
    if ((a === null)) {
      a = $thiz.G;
    }
    var i$6 = (31 & $thiz.u);
    if (($thiz.y === 1)) {
      if ((i$6 > 0)) {
        var src$5 = a;
        var dest$5 = a;
        var length$5 = ((32 - i$6) | 0);
        src$5.j(i$6, dest$5, 0, length$5);
      }
      $thiz.G = a;
      $thiz.w = (($thiz.w - $thiz.u) | 0);
      $thiz.u = 0;
    } else {
      if ((i$6 > 0)) {
        a = $m_ju_Arrays$().N(a, i$6, 32);
      }
      aParent.a[0] = a;
    }
  }
  $thiz.e1 = false;
}
function $p_sci_VectorBuilder__addArr1__AO__V($thiz, data) {
  var dl = data.a.length;
  if ((dl > 0)) {
    if (($thiz.w === 32)) {
      $p_sci_VectorBuilder__advance__V($thiz);
    }
    var a = ((32 - $thiz.w) | 0);
    var copy1 = ((a < dl) ? a : dl);
    var copy2 = ((dl - copy1) | 0);
    var dest = $thiz.G;
    var destPos = $thiz.w;
    data.j(0, dest, destPos, copy1);
    $thiz.w = (($thiz.w + copy1) | 0);
    if ((copy2 > 0)) {
      $p_sci_VectorBuilder__advance__V($thiz);
      var dest$1 = $thiz.G;
      data.j(copy1, dest$1, 0, copy2);
      $thiz.w = (($thiz.w + copy2) | 0);
    }
  }
}
function $p_sci_VectorBuilder__addArrN__AO__I__V($thiz, slice, dim) {
  if ((slice.a.length === 0)) {
    return (void 0);
  }
  if (($thiz.w === 32)) {
    $p_sci_VectorBuilder__advance__V($thiz);
  }
  var sl = slice.a.length;
  switch (dim) {
    case 2: {
      var a = (31 & ((((1024 - $thiz.n) | 0) >>> 5) | 0));
      var copy1 = ((a < sl) ? a : sl);
      var copy2 = ((sl - copy1) | 0);
      var destPos = (31 & (($thiz.n >>> 5) | 0));
      var dest = $thiz.q;
      slice.j(0, dest, destPos, copy1);
      $p_sci_VectorBuilder__advanceN__I__V($thiz, (copy1 << 5));
      if ((copy2 > 0)) {
        var dest$1 = $thiz.q;
        slice.j(copy1, dest$1, 0, copy2);
        $p_sci_VectorBuilder__advanceN__I__V($thiz, (copy2 << 5));
      }
      break;
    }
    case 3: {
      if (((($thiz.n % 1024) | 0) !== 0)) {
        var f = ((e$2$2) => {
          $p_sci_VectorBuilder__addArrN__AO__I__V($thiz, e$2$2, 2);
        });
        var len = slice.a.length;
        var i = 0;
        if ((slice !== null)) {
          while ((i < len)) {
            var x0 = slice.a[i];
            f(x0);
            i = ((1 + i) | 0);
          }
        } else if ((slice instanceof $ac_I)) {
          while ((i < len)) {
            var x0$1 = slice.a[i];
            f(x0$1);
            i = ((1 + i) | 0);
          }
        } else if ((slice instanceof $ac_D)) {
          while ((i < len)) {
            var x0$2 = slice.a[i];
            f(x0$2);
            i = ((1 + i) | 0);
          }
        } else if ((slice instanceof $ac_J)) {
          while ((i < len)) {
            var t = slice.a[i];
            var lo = t.c;
            var hi = t.d;
            f(new $c_RTLong(lo, hi));
            i = ((1 + i) | 0);
          }
        } else if ((slice instanceof $ac_F)) {
          while ((i < len)) {
            var x0$3 = slice.a[i];
            f(x0$3);
            i = ((1 + i) | 0);
          }
        } else if ((slice instanceof $ac_C)) {
          while ((i < len)) {
            var x0$4 = slice.a[i];
            f($bC(x0$4));
            i = ((1 + i) | 0);
          }
        } else if ((slice instanceof $ac_B)) {
          while ((i < len)) {
            var x0$5 = slice.a[i];
            f(x0$5);
            i = ((1 + i) | 0);
          }
        } else if ((slice instanceof $ac_S)) {
          while ((i < len)) {
            var x0$6 = slice.a[i];
            f(x0$6);
            i = ((1 + i) | 0);
          }
        } else if ((slice instanceof $ac_Z)) {
          while ((i < len)) {
            var x0$7 = slice.a[i];
            f(x0$7);
            i = ((1 + i) | 0);
          }
        } else {
          throw new $c_s_MatchError(slice);
        }
        return (void 0);
      }
      var a$1 = (31 & ((((32768 - $thiz.n) | 0) >>> 10) | 0));
      var copy1$2 = ((a$1 < sl) ? a$1 : sl);
      var copy2$2 = ((sl - copy1$2) | 0);
      var destPos$2 = (31 & (($thiz.n >>> 10) | 0));
      var dest$2 = $thiz.v;
      slice.j(0, dest$2, destPos$2, copy1$2);
      $p_sci_VectorBuilder__advanceN__I__V($thiz, (copy1$2 << 10));
      if ((copy2$2 > 0)) {
        var dest$3 = $thiz.v;
        slice.j(copy1$2, dest$3, 0, copy2$2);
        $p_sci_VectorBuilder__advanceN__I__V($thiz, (copy2$2 << 10));
      }
      break;
    }
    case 4: {
      if (((($thiz.n % 32768) | 0) !== 0)) {
        var f$1 = ((e$2$2$1) => {
          $p_sci_VectorBuilder__addArrN__AO__I__V($thiz, e$2$2$1, 3);
        });
        var len$1 = slice.a.length;
        var i$1 = 0;
        if ((slice !== null)) {
          while ((i$1 < len$1)) {
            var x0$8 = slice.a[i$1];
            f$1(x0$8);
            i$1 = ((1 + i$1) | 0);
          }
        } else if ((slice instanceof $ac_I)) {
          while ((i$1 < len$1)) {
            var x0$9 = slice.a[i$1];
            f$1(x0$9);
            i$1 = ((1 + i$1) | 0);
          }
        } else if ((slice instanceof $ac_D)) {
          while ((i$1 < len$1)) {
            var x0$10 = slice.a[i$1];
            f$1(x0$10);
            i$1 = ((1 + i$1) | 0);
          }
        } else if ((slice instanceof $ac_J)) {
          while ((i$1 < len$1)) {
            var t$1 = slice.a[i$1];
            var lo$1 = t$1.c;
            var hi$1 = t$1.d;
            f$1(new $c_RTLong(lo$1, hi$1));
            i$1 = ((1 + i$1) | 0);
          }
        } else if ((slice instanceof $ac_F)) {
          while ((i$1 < len$1)) {
            var x0$11 = slice.a[i$1];
            f$1(x0$11);
            i$1 = ((1 + i$1) | 0);
          }
        } else if ((slice instanceof $ac_C)) {
          while ((i$1 < len$1)) {
            var x0$12 = slice.a[i$1];
            f$1($bC(x0$12));
            i$1 = ((1 + i$1) | 0);
          }
        } else if ((slice instanceof $ac_B)) {
          while ((i$1 < len$1)) {
            var x0$13 = slice.a[i$1];
            f$1(x0$13);
            i$1 = ((1 + i$1) | 0);
          }
        } else if ((slice instanceof $ac_S)) {
          while ((i$1 < len$1)) {
            var x0$14 = slice.a[i$1];
            f$1(x0$14);
            i$1 = ((1 + i$1) | 0);
          }
        } else if ((slice instanceof $ac_Z)) {
          while ((i$1 < len$1)) {
            var x0$15 = slice.a[i$1];
            f$1(x0$15);
            i$1 = ((1 + i$1) | 0);
          }
        } else {
          throw new $c_s_MatchError(slice);
        }
        return (void 0);
      }
      var a$2 = (31 & ((((1048576 - $thiz.n) | 0) >>> 15) | 0));
      var copy1$3 = ((a$2 < sl) ? a$2 : sl);
      var copy2$3 = ((sl - copy1$3) | 0);
      var destPos$3 = (31 & (($thiz.n >>> 15) | 0));
      var dest$4 = $thiz.D;
      slice.j(0, dest$4, destPos$3, copy1$3);
      $p_sci_VectorBuilder__advanceN__I__V($thiz, (copy1$3 << 15));
      if ((copy2$3 > 0)) {
        var dest$5 = $thiz.D;
        slice.j(copy1$3, dest$5, 0, copy2$3);
        $p_sci_VectorBuilder__advanceN__I__V($thiz, (copy2$3 << 15));
      }
      break;
    }
    case 5: {
      if (((($thiz.n % 1048576) | 0) !== 0)) {
        var f$2 = ((e$2$2$2) => {
          $p_sci_VectorBuilder__addArrN__AO__I__V($thiz, e$2$2$2, 4);
        });
        var len$2 = slice.a.length;
        var i$2 = 0;
        if ((slice !== null)) {
          while ((i$2 < len$2)) {
            var x0$16 = slice.a[i$2];
            f$2(x0$16);
            i$2 = ((1 + i$2) | 0);
          }
        } else if ((slice instanceof $ac_I)) {
          while ((i$2 < len$2)) {
            var x0$17 = slice.a[i$2];
            f$2(x0$17);
            i$2 = ((1 + i$2) | 0);
          }
        } else if ((slice instanceof $ac_D)) {
          while ((i$2 < len$2)) {
            var x0$18 = slice.a[i$2];
            f$2(x0$18);
            i$2 = ((1 + i$2) | 0);
          }
        } else if ((slice instanceof $ac_J)) {
          while ((i$2 < len$2)) {
            var t$2 = slice.a[i$2];
            var lo$2 = t$2.c;
            var hi$2 = t$2.d;
            f$2(new $c_RTLong(lo$2, hi$2));
            i$2 = ((1 + i$2) | 0);
          }
        } else if ((slice instanceof $ac_F)) {
          while ((i$2 < len$2)) {
            var x0$19 = slice.a[i$2];
            f$2(x0$19);
            i$2 = ((1 + i$2) | 0);
          }
        } else if ((slice instanceof $ac_C)) {
          while ((i$2 < len$2)) {
            var x0$20 = slice.a[i$2];
            f$2($bC(x0$20));
            i$2 = ((1 + i$2) | 0);
          }
        } else if ((slice instanceof $ac_B)) {
          while ((i$2 < len$2)) {
            var x0$21 = slice.a[i$2];
            f$2(x0$21);
            i$2 = ((1 + i$2) | 0);
          }
        } else if ((slice instanceof $ac_S)) {
          while ((i$2 < len$2)) {
            var x0$22 = slice.a[i$2];
            f$2(x0$22);
            i$2 = ((1 + i$2) | 0);
          }
        } else if ((slice instanceof $ac_Z)) {
          while ((i$2 < len$2)) {
            var x0$23 = slice.a[i$2];
            f$2(x0$23);
            i$2 = ((1 + i$2) | 0);
          }
        } else {
          throw new $c_s_MatchError(slice);
        }
        return (void 0);
      }
      var a$3 = (31 & ((((33554432 - $thiz.n) | 0) >>> 20) | 0));
      var copy1$4 = ((a$3 < sl) ? a$3 : sl);
      var copy2$4 = ((sl - copy1$4) | 0);
      var destPos$4 = (31 & (($thiz.n >>> 20) | 0));
      var dest$6 = $thiz.J;
      slice.j(0, dest$6, destPos$4, copy1$4);
      $p_sci_VectorBuilder__advanceN__I__V($thiz, (copy1$4 << 20));
      if ((copy2$4 > 0)) {
        var dest$7 = $thiz.J;
        slice.j(copy1$4, dest$7, 0, copy2$4);
        $p_sci_VectorBuilder__advanceN__I__V($thiz, (copy2$4 << 20));
      }
      break;
    }
    case 6: {
      if (((($thiz.n % 33554432) | 0) !== 0)) {
        var f$3 = ((e$2$2$3) => {
          $p_sci_VectorBuilder__addArrN__AO__I__V($thiz, e$2$2$3, 5);
        });
        var len$3 = slice.a.length;
        var i$3 = 0;
        if ((slice !== null)) {
          while ((i$3 < len$3)) {
            var x0$24 = slice.a[i$3];
            f$3(x0$24);
            i$3 = ((1 + i$3) | 0);
          }
        } else if ((slice instanceof $ac_I)) {
          while ((i$3 < len$3)) {
            var x0$25 = slice.a[i$3];
            f$3(x0$25);
            i$3 = ((1 + i$3) | 0);
          }
        } else if ((slice instanceof $ac_D)) {
          while ((i$3 < len$3)) {
            var x0$26 = slice.a[i$3];
            f$3(x0$26);
            i$3 = ((1 + i$3) | 0);
          }
        } else if ((slice instanceof $ac_J)) {
          while ((i$3 < len$3)) {
            var t$3 = slice.a[i$3];
            var lo$3 = t$3.c;
            var hi$3 = t$3.d;
            f$3(new $c_RTLong(lo$3, hi$3));
            i$3 = ((1 + i$3) | 0);
          }
        } else if ((slice instanceof $ac_F)) {
          while ((i$3 < len$3)) {
            var x0$27 = slice.a[i$3];
            f$3(x0$27);
            i$3 = ((1 + i$3) | 0);
          }
        } else if ((slice instanceof $ac_C)) {
          while ((i$3 < len$3)) {
            var x0$28 = slice.a[i$3];
            f$3($bC(x0$28));
            i$3 = ((1 + i$3) | 0);
          }
        } else if ((slice instanceof $ac_B)) {
          while ((i$3 < len$3)) {
            var x0$29 = slice.a[i$3];
            f$3(x0$29);
            i$3 = ((1 + i$3) | 0);
          }
        } else if ((slice instanceof $ac_S)) {
          while ((i$3 < len$3)) {
            var x0$30 = slice.a[i$3];
            f$3(x0$30);
            i$3 = ((1 + i$3) | 0);
          }
        } else if ((slice instanceof $ac_Z)) {
          while ((i$3 < len$3)) {
            var x0$31 = slice.a[i$3];
            f$3(x0$31);
            i$3 = ((1 + i$3) | 0);
          }
        } else {
          throw new $c_s_MatchError(slice);
        }
        return (void 0);
      }
      var destPos$5 = (($thiz.n >>> 25) | 0);
      if ((((destPos$5 + sl) | 0) > 64)) {
        throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), "exceeding 2^31 elements");
      }
      var dest$8 = $thiz.a1;
      slice.j(0, dest$8, destPos$5, sl);
      $p_sci_VectorBuilder__advanceN__I__V($thiz, (sl << 25));
      break;
    }
    default: {
      throw new $c_s_MatchError(dim);
    }
  }
}
function $p_sci_VectorBuilder__addVector__sci_Vector__sci_VectorBuilder($thiz, xs) {
  var sliceCount = xs.b7();
  var sliceIdx = 0;
  while ((sliceIdx < sliceCount)) {
    var slice = xs.b6(sliceIdx);
    var idx = sliceIdx;
    var c = ((sliceCount / 2) | 0);
    var a = ((idx - c) | 0);
    var x1 = ((((1 + c) | 0) - ((a < 0) ? ((-a) | 0) : a)) | 0);
    if ((x1 === 1)) {
      $p_sci_VectorBuilder__addArr1__AO__V($thiz, slice);
    } else if ((($thiz.w === 32) || ($thiz.w === 0))) {
      $p_sci_VectorBuilder__addArrN__AO__I__V($thiz, slice, x1);
    } else {
      $m_sci_VectorStatics$().f9((((-2) + x1) | 0), slice, new $c_sr_AbstractFunction1_$$Lambda$70e1780b84463d18653aacefee3ab989ac625f28(((data$2$2) => {
        $p_sci_VectorBuilder__addArr1__AO__V($thiz, data$2$2);
      })));
    }
    sliceIdx = ((1 + sliceIdx) | 0);
  }
  return $thiz;
}
function $p_sci_VectorBuilder__advance__V($thiz) {
  var idx = ((32 + $thiz.n) | 0);
  var xor = (idx ^ $thiz.n);
  $thiz.n = idx;
  $thiz.w = 0;
  $p_sci_VectorBuilder__advance1__I__I__V($thiz, idx, xor);
}
function $p_sci_VectorBuilder__advanceN__I__V($thiz, n) {
  if ((n > 0)) {
    var idx = (($thiz.n + n) | 0);
    var xor = (idx ^ $thiz.n);
    $thiz.n = idx;
    $thiz.w = 0;
    $p_sci_VectorBuilder__advance1__I__I__V($thiz, idx, xor);
  }
}
function $p_sci_VectorBuilder__advance1__I__I__V($thiz, idx, xor) {
  if ((xor <= 0)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), ((((((((((((((((("advance1(" + idx) + ", ") + xor) + "): a1=") + $thiz.G) + ", a2=") + $thiz.q) + ", a3=") + $thiz.v) + ", a4=") + $thiz.D) + ", a5=") + $thiz.J) + ", a6=") + $thiz.a1) + ", depth=") + $thiz.y));
  } else if ((xor < 1024)) {
    if (($thiz.y <= 1)) {
      $thiz.q = new ($d_O.r().r().C)(32);
      $thiz.q.a[0] = $thiz.G;
      $thiz.y = 2;
    }
    $thiz.G = new $ac_O(32);
    $thiz.q.a[(31 & ((idx >>> 5) | 0))] = $thiz.G;
  } else if ((xor < 32768)) {
    if (($thiz.y <= 2)) {
      $thiz.v = new ($d_O.r().r().r().C)(32);
      $thiz.v.a[0] = $thiz.q;
      $thiz.y = 3;
    }
    $thiz.G = new $ac_O(32);
    $thiz.q = new ($d_O.r().r().C)(32);
    $thiz.q.a[(31 & ((idx >>> 5) | 0))] = $thiz.G;
    $thiz.v.a[(31 & ((idx >>> 10) | 0))] = $thiz.q;
  } else if ((xor < 1048576)) {
    if (($thiz.y <= 3)) {
      $thiz.D = new ($d_O.r().r().r().r().C)(32);
      $thiz.D.a[0] = $thiz.v;
      $thiz.y = 4;
    }
    $thiz.G = new $ac_O(32);
    $thiz.q = new ($d_O.r().r().C)(32);
    $thiz.v = new ($d_O.r().r().r().C)(32);
    $thiz.q.a[(31 & ((idx >>> 5) | 0))] = $thiz.G;
    $thiz.v.a[(31 & ((idx >>> 10) | 0))] = $thiz.q;
    $thiz.D.a[(31 & ((idx >>> 15) | 0))] = $thiz.v;
  } else if ((xor < 33554432)) {
    if (($thiz.y <= 4)) {
      $thiz.J = new ($d_O.r().r().r().r().r().C)(32);
      $thiz.J.a[0] = $thiz.D;
      $thiz.y = 5;
    }
    $thiz.G = new $ac_O(32);
    $thiz.q = new ($d_O.r().r().C)(32);
    $thiz.v = new ($d_O.r().r().r().C)(32);
    $thiz.D = new ($d_O.r().r().r().r().C)(32);
    $thiz.q.a[(31 & ((idx >>> 5) | 0))] = $thiz.G;
    $thiz.v.a[(31 & ((idx >>> 10) | 0))] = $thiz.q;
    $thiz.D.a[(31 & ((idx >>> 15) | 0))] = $thiz.v;
    $thiz.J.a[(31 & ((idx >>> 20) | 0))] = $thiz.D;
  } else {
    if (($thiz.y <= 5)) {
      $thiz.a1 = new ($d_O.r().r().r().r().r().r().C)(64);
      $thiz.a1.a[0] = $thiz.J;
      $thiz.y = 6;
    }
    $thiz.G = new $ac_O(32);
    $thiz.q = new ($d_O.r().r().C)(32);
    $thiz.v = new ($d_O.r().r().r().C)(32);
    $thiz.D = new ($d_O.r().r().r().r().C)(32);
    $thiz.J = new ($d_O.r().r().r().r().r().C)(32);
    $thiz.q.a[(31 & ((idx >>> 5) | 0))] = $thiz.G;
    $thiz.v.a[(31 & ((idx >>> 10) | 0))] = $thiz.q;
    $thiz.D.a[(31 & ((idx >>> 15) | 0))] = $thiz.v;
    $thiz.J.a[(31 & ((idx >>> 20) | 0))] = $thiz.D;
    $thiz.a1.a[((idx >>> 25) | 0)] = $thiz.J;
  }
}
/** @constructor */
function $c_sci_VectorBuilder() {
  this.a1 = null;
  this.J = null;
  this.D = null;
  this.v = null;
  this.q = null;
  this.G = null;
  this.w = 0;
  this.n = 0;
  this.u = 0;
  this.e1 = false;
  this.y = 0;
  this.G = new $ac_O(32);
  this.w = 0;
  this.n = 0;
  this.u = 0;
  this.e1 = false;
  this.y = 1;
}
$p = $c_sci_VectorBuilder.prototype = new $h_O();
$p.constructor = $c_sci_VectorBuilder;
/** @constructor */
function $h_sci_VectorBuilder() {
}
$h_sci_VectorBuilder.prototype = $p;
$p.ei = (function(size) {
});
$p.ig = (function(v) {
  var x1 = v.b7();
  switch (x1) {
    case 0: {
      break;
    }
    case 1: {
      this.y = 1;
      var i = v.s.a.length;
      this.w = (31 & i);
      this.n = ((i - this.w) | 0);
      var a = v.s;
      this.G = ((a.a.length === 32) ? a : $m_ju_Arrays$().N(a, 0, 32));
      break;
    }
    case 3: {
      var d2 = v.bX;
      var a$1 = v.M;
      this.G = ((a$1.a.length === 32) ? a$1 : $m_ju_Arrays$().N(a$1, 0, 32));
      this.y = 2;
      this.u = ((32 - v.dW) | 0);
      var i$1 = ((v.W + this.u) | 0);
      this.w = (31 & i$1);
      this.n = ((i$1 - this.w) | 0);
      this.q = new ($d_O.r().r().C)(32);
      this.q.a[0] = v.s;
      var dest = this.q;
      var length = d2.a.length;
      d2.j(0, dest, 1, length);
      this.q.a[((1 + d2.a.length) | 0)] = this.G;
      break;
    }
    case 5: {
      var d3 = v.bY;
      var s2 = v.bZ;
      var a$2 = v.M;
      this.G = ((a$2.a.length === 32) ? a$2 : $m_ju_Arrays$().N(a$2, 0, 32));
      this.y = 3;
      this.u = ((1024 - v.dX) | 0);
      var i$2 = ((v.W + this.u) | 0);
      this.w = (31 & i$2);
      this.n = ((i$2 - this.w) | 0);
      this.v = new ($d_O.r().r().r().C)(32);
      this.v.a[0] = $m_sci_VectorStatics$().b2(v.s, v.cV);
      var dest$1 = this.v;
      var length$1 = d3.a.length;
      d3.j(0, dest$1, 1, length$1);
      this.q = $m_ju_Arrays$().I(s2, 32);
      this.v.a[((1 + d3.a.length) | 0)] = this.q;
      this.q.a[s2.a.length] = this.G;
      break;
    }
    case 7: {
      var d4 = v.c0;
      var s3 = v.c2;
      var s2$2 = v.c1;
      var a$3 = v.M;
      this.G = ((a$3.a.length === 32) ? a$3 : $m_ju_Arrays$().N(a$3, 0, 32));
      this.y = 4;
      this.u = ((32768 - v.dY) | 0);
      var i$3 = ((v.W + this.u) | 0);
      this.w = (31 & i$3);
      this.n = ((i$3 - this.w) | 0);
      this.D = new ($d_O.r().r().r().r().C)(32);
      this.D.a[0] = $m_sci_VectorStatics$().b2($m_sci_VectorStatics$().b2(v.s, v.cY), v.cZ);
      var dest$2 = this.D;
      var length$2 = d4.a.length;
      d4.j(0, dest$2, 1, length$2);
      this.v = $m_ju_Arrays$().I(s3, 32);
      this.q = $m_ju_Arrays$().I(s2$2, 32);
      this.D.a[((1 + d4.a.length) | 0)] = this.v;
      this.v.a[s3.a.length] = this.q;
      this.q.a[s2$2.a.length] = this.G;
      break;
    }
    case 9: {
      var d5 = v.c3;
      var s4 = v.c6;
      var s3$2 = v.c5;
      var s2$3 = v.c4;
      var a$4 = v.M;
      this.G = ((a$4.a.length === 32) ? a$4 : $m_ju_Arrays$().N(a$4, 0, 32));
      this.y = 5;
      this.u = ((1048576 - v.dZ) | 0);
      var i$4 = ((v.W + this.u) | 0);
      this.w = (31 & i$4);
      this.n = ((i$4 - this.w) | 0);
      this.J = new ($d_O.r().r().r().r().r().C)(32);
      this.J.a[0] = $m_sci_VectorStatics$().b2($m_sci_VectorStatics$().b2($m_sci_VectorStatics$().b2(v.s, v.d3), v.d4), v.d5);
      var dest$3 = this.J;
      var length$3 = d5.a.length;
      d5.j(0, dest$3, 1, length$3);
      this.D = $m_ju_Arrays$().I(s4, 32);
      this.v = $m_ju_Arrays$().I(s3$2, 32);
      this.q = $m_ju_Arrays$().I(s2$3, 32);
      this.J.a[((1 + d5.a.length) | 0)] = this.D;
      this.D.a[s4.a.length] = this.v;
      this.v.a[s3$2.a.length] = this.q;
      this.q.a[s2$3.a.length] = this.G;
      break;
    }
    case 11: {
      var d6 = v.c7;
      var s5 = v.cb;
      var s4$2 = v.ca;
      var s3$3 = v.c9;
      var s2$4 = v.c8;
      var a$5 = v.M;
      this.G = ((a$5.a.length === 32) ? a$5 : $m_ju_Arrays$().N(a$5, 0, 32));
      this.y = 6;
      this.u = ((33554432 - v.e0) | 0);
      var i$5 = ((v.W + this.u) | 0);
      this.w = (31 & i$5);
      this.n = ((i$5 - this.w) | 0);
      this.a1 = new ($d_O.r().r().r().r().r().r().C)(64);
      this.a1.a[0] = $m_sci_VectorStatics$().b2($m_sci_VectorStatics$().b2($m_sci_VectorStatics$().b2($m_sci_VectorStatics$().b2(v.s, v.da), v.db), v.dc), v.dd);
      var dest$4 = this.a1;
      var length$4 = d6.a.length;
      d6.j(0, dest$4, 1, length$4);
      this.J = $m_ju_Arrays$().I(s5, 32);
      this.D = $m_ju_Arrays$().I(s4$2, 32);
      this.v = $m_ju_Arrays$().I(s3$3, 32);
      this.q = $m_ju_Arrays$().I(s2$4, 32);
      this.a1.a[((1 + d6.a.length) | 0)] = this.J;
      this.J.a[s5.a.length] = this.D;
      this.D.a[s4$2.a.length] = this.v;
      this.v.a[s3$3.a.length] = this.q;
      this.q.a[s2$4.a.length] = this.G;
      break;
    }
    default: {
      throw new $c_s_MatchError(x1);
    }
  }
  if (((this.w === 0) && (this.n > 0))) {
    this.w = 32;
    this.n = (((-32) + this.n) | 0);
  }
  return this;
});
$p.hc = (function(elem) {
  if ((this.w === 32)) {
    $p_sci_VectorBuilder__advance__V(this);
  }
  this.G.a[this.w] = elem;
  this.w = ((1 + this.w) | 0);
  return this;
});
$p.fW = (function(xs) {
  return ((xs instanceof $c_sci_Vector) ? ((((this.w === 0) && (this.n === 0)) && (!this.e1)) ? this.ig(xs) : $p_sci_VectorBuilder__addVector__sci_Vector__sci_VectorBuilder(this, xs)) : $f_scm_Growable__addAll__sc_IterableOnce__scm_Growable(this, xs));
});
$p.gz = (function() {
  if (this.e1) {
    $p_sci_VectorBuilder__leftAlignPrefix__V(this);
  }
  var len = ((this.w + this.n) | 0);
  var realLen = ((len - this.u) | 0);
  if ((realLen === 0)) {
    $m_sci_Vector$();
    return $m_sci_Vector0$();
  } else if ((len < 0)) {
    throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), ("Vector cannot have negative size " + len));
  } else if ((len <= 32)) {
    var a = this.G;
    return new $c_sci_Vector1(((a.a.length === realLen) ? a : $m_ju_Arrays$().I(a, realLen)));
  } else if ((len <= 1024)) {
    var i1 = (31 & (((-1) + len) | 0));
    var i2 = (((((-1) + len) | 0) >>> 5) | 0);
    var data = $m_ju_Arrays$().N(this.q, 1, i2);
    var prefix1 = this.q.a[0];
    var a$1 = this.q.a[i2];
    var len$1 = ((1 + i1) | 0);
    var suffix1 = ((a$1.a.length === len$1) ? a$1 : $m_ju_Arrays$().I(a$1, len$1));
    return new $c_sci_Vector2(prefix1, ((32 - this.u) | 0), data, suffix1, realLen);
  } else if ((len <= 32768)) {
    var i1$2 = (31 & (((-1) + len) | 0));
    var i2$2 = (31 & (((((-1) + len) | 0) >>> 5) | 0));
    var i3 = (((((-1) + len) | 0) >>> 10) | 0);
    var data$2 = $m_ju_Arrays$().N(this.v, 1, i3);
    var a$2 = this.v.a[0];
    var prefix2 = $m_ju_Arrays$().N(a$2, 1, a$2.a.length);
    var prefix1$2 = this.v.a[0].a[0];
    var suffix2 = $m_ju_Arrays$().I(this.v.a[i3], i2$2);
    var a$3 = this.v.a[i3].a[i2$2];
    var len$2 = ((1 + i1$2) | 0);
    var suffix1$2 = ((a$3.a.length === len$2) ? a$3 : $m_ju_Arrays$().I(a$3, len$2));
    var len1 = prefix1$2.a.length;
    return new $c_sci_Vector3(prefix1$2, len1, prefix2, ((len1 + (prefix2.a.length << 5)) | 0), data$2, suffix2, suffix1$2, realLen);
  } else if ((len <= 1048576)) {
    var i1$3 = (31 & (((-1) + len) | 0));
    var i2$3 = (31 & (((((-1) + len) | 0) >>> 5) | 0));
    var i3$2 = (31 & (((((-1) + len) | 0) >>> 10) | 0));
    var i4 = (((((-1) + len) | 0) >>> 15) | 0);
    var data$3 = $m_ju_Arrays$().N(this.D, 1, i4);
    var a$4 = this.D.a[0];
    var prefix3 = $m_ju_Arrays$().N(a$4, 1, a$4.a.length);
    var a$5 = this.D.a[0].a[0];
    var prefix2$2 = $m_ju_Arrays$().N(a$5, 1, a$5.a.length);
    var prefix1$3 = this.D.a[0].a[0].a[0];
    var suffix3 = $m_ju_Arrays$().I(this.D.a[i4], i3$2);
    var suffix2$2 = $m_ju_Arrays$().I(this.D.a[i4].a[i3$2], i2$3);
    var a$6 = this.D.a[i4].a[i3$2].a[i2$3];
    var len$3 = ((1 + i1$3) | 0);
    var suffix1$3 = ((a$6.a.length === len$3) ? a$6 : $m_ju_Arrays$().I(a$6, len$3));
    var len1$2 = prefix1$3.a.length;
    var len12$2 = ((len1$2 + (prefix2$2.a.length << 5)) | 0);
    return new $c_sci_Vector4(prefix1$3, len1$2, prefix2$2, len12$2, prefix3, ((len12$2 + (prefix3.a.length << 10)) | 0), data$3, suffix3, suffix2$2, suffix1$3, realLen);
  } else if ((len <= 33554432)) {
    var i1$4 = (31 & (((-1) + len) | 0));
    var i2$4 = (31 & (((((-1) + len) | 0) >>> 5) | 0));
    var i3$3 = (31 & (((((-1) + len) | 0) >>> 10) | 0));
    var i4$2 = (31 & (((((-1) + len) | 0) >>> 15) | 0));
    var i5 = (((((-1) + len) | 0) >>> 20) | 0);
    var data$4 = $m_ju_Arrays$().N(this.J, 1, i5);
    var a$7 = this.J.a[0];
    var prefix4 = $m_ju_Arrays$().N(a$7, 1, a$7.a.length);
    var a$8 = this.J.a[0].a[0];
    var prefix3$2 = $m_ju_Arrays$().N(a$8, 1, a$8.a.length);
    var a$9 = this.J.a[0].a[0].a[0];
    var prefix2$3 = $m_ju_Arrays$().N(a$9, 1, a$9.a.length);
    var prefix1$4 = this.J.a[0].a[0].a[0].a[0];
    var suffix4 = $m_ju_Arrays$().I(this.J.a[i5], i4$2);
    var suffix3$2 = $m_ju_Arrays$().I(this.J.a[i5].a[i4$2], i3$3);
    var suffix2$3 = $m_ju_Arrays$().I(this.J.a[i5].a[i4$2].a[i3$3], i2$4);
    var a$10 = this.J.a[i5].a[i4$2].a[i3$3].a[i2$4];
    var len$4 = ((1 + i1$4) | 0);
    var suffix1$4 = ((a$10.a.length === len$4) ? a$10 : $m_ju_Arrays$().I(a$10, len$4));
    var len1$3 = prefix1$4.a.length;
    var len12$3 = ((len1$3 + (prefix2$3.a.length << 5)) | 0);
    var len123$2 = ((len12$3 + (prefix3$2.a.length << 10)) | 0);
    return new $c_sci_Vector5(prefix1$4, len1$3, prefix2$3, len12$3, prefix3$2, len123$2, prefix4, ((len123$2 + (prefix4.a.length << 15)) | 0), data$4, suffix4, suffix3$2, suffix2$3, suffix1$4, realLen);
  } else {
    var i1$5 = (31 & (((-1) + len) | 0));
    var i2$5 = (31 & (((((-1) + len) | 0) >>> 5) | 0));
    var i3$4 = (31 & (((((-1) + len) | 0) >>> 10) | 0));
    var i4$3 = (31 & (((((-1) + len) | 0) >>> 15) | 0));
    var i5$2 = (31 & (((((-1) + len) | 0) >>> 20) | 0));
    var i6 = (((((-1) + len) | 0) >>> 25) | 0);
    var data$5 = $m_ju_Arrays$().N(this.a1, 1, i6);
    var a$11 = this.a1.a[0];
    var prefix5 = $m_ju_Arrays$().N(a$11, 1, a$11.a.length);
    var a$12 = this.a1.a[0].a[0];
    var prefix4$2 = $m_ju_Arrays$().N(a$12, 1, a$12.a.length);
    var a$13 = this.a1.a[0].a[0].a[0];
    var prefix3$3 = $m_ju_Arrays$().N(a$13, 1, a$13.a.length);
    var a$14 = this.a1.a[0].a[0].a[0].a[0];
    var prefix2$4 = $m_ju_Arrays$().N(a$14, 1, a$14.a.length);
    var prefix1$5 = this.a1.a[0].a[0].a[0].a[0].a[0];
    var suffix5 = $m_ju_Arrays$().I(this.a1.a[i6], i5$2);
    var suffix4$2 = $m_ju_Arrays$().I(this.a1.a[i6].a[i5$2], i4$3);
    var suffix3$3 = $m_ju_Arrays$().I(this.a1.a[i6].a[i5$2].a[i4$3], i3$4);
    var suffix2$4 = $m_ju_Arrays$().I(this.a1.a[i6].a[i5$2].a[i4$3].a[i3$4], i2$5);
    var a$15 = this.a1.a[i6].a[i5$2].a[i4$3].a[i3$4].a[i2$5];
    var len$5 = ((1 + i1$5) | 0);
    var suffix1$5 = ((a$15.a.length === len$5) ? a$15 : $m_ju_Arrays$().I(a$15, len$5));
    var len1$4 = prefix1$5.a.length;
    var len12$4 = ((len1$4 + (prefix2$4.a.length << 5)) | 0);
    var len123$3 = ((len12$4 + (prefix3$3.a.length << 10)) | 0);
    var len1234$2 = ((len123$3 + (prefix4$2.a.length << 15)) | 0);
    return new $c_sci_Vector6(prefix1$5, len1$4, prefix2$4, len12$4, prefix3$3, len123$3, prefix4$2, len1234$2, prefix5, ((len1234$2 + (prefix5.a.length << 20)) | 0), data$5, suffix5, suffix4$2, suffix3$3, suffix2$4, suffix1$5, realLen);
  }
});
$p.A = (function() {
  return (((((((("VectorBuilder(len1=" + this.w) + ", lenRest=") + this.n) + ", offset=") + this.u) + ", depth=") + this.y) + ")");
});
$p.eg = (function() {
  return this.gz();
});
$p.dj = (function(elems) {
  return this.fW(elems);
});
$p.dk = (function(elem) {
  return this.hc(elem);
});
var $d_sci_VectorBuilder = new $TypeData().i($c_sci_VectorBuilder, "scala.collection.immutable.VectorBuilder", ({
  df: 1,
  b6: 1,
  ad: 1,
  a7: 1,
  a6: 1
}));
/** @constructor */
function $c_scm_ArrayBuffer$() {
  this.fJ = null;
  $n_scm_ArrayBuffer$ = this;
  this.fJ = new $ac_O(0);
}
$p = $c_scm_ArrayBuffer$.prototype = new $h_O();
$p.constructor = $c_scm_ArrayBuffer$;
/** @constructor */
function $h_scm_ArrayBuffer$() {
}
$h_scm_ArrayBuffer$.prototype = $p;
$p.i9 = (function(coll) {
  var k = coll.E();
  if ((k >= 0)) {
    var array = this.gB(this.fJ, 0, k);
    var actual = ($is_sc_Iterable(coll) ? coll.ac(array, 0, 2147483647) : coll.m().ac(array, 0, 2147483647));
    if ((actual !== k)) {
      throw new $c_jl_IllegalStateException(((("Copied " + actual) + " of ") + k));
    }
    return $ct_scm_ArrayBuffer__AO__I__(new $c_scm_ArrayBuffer(), array, k);
  } else {
    return $ct_scm_ArrayBuffer__(new $c_scm_ArrayBuffer()).fX(coll);
  }
});
$p.iG = (function(arrayLen, targetLen) {
  if ((targetLen < 0)) {
    throw $ct_jl_RuntimeException__T__(new $c_jl_RuntimeException(), ((((("Overflow while resizing array of array-backed collection. Requested length: " + targetLen) + "; current length: ") + arrayLen) + "; increase: ") + ((targetLen - arrayLen) | 0)));
  } else if ((targetLen <= arrayLen)) {
    return (-1);
  } else if ((targetLen > 2147483639)) {
    throw $ct_jl_RuntimeException__T__(new $c_jl_RuntimeException(), ((("Array of array-backed collection exceeds VM length limit of 2147483639. Requested length: " + targetLen) + "; current length: ") + arrayLen));
  } else if ((arrayLen > 1073741819)) {
    return 2147483639;
  } else {
    var x = (arrayLen << 1);
    var y = ((x > 16) ? x : 16);
    return ((targetLen > y) ? targetLen : y);
  }
});
$p.gB = (function(array, curSize, targetSize) {
  var newLen = this.iG(array.a.length, targetSize);
  if ((newLen < 0)) {
    return array;
  } else {
    var res = new $ac_O(newLen);
    array.j(0, res, 0, curSize);
    return res;
  }
});
$p.dr = (function(source) {
  return this.i9(source);
});
var $d_scm_ArrayBuffer$ = new $TypeData().i($c_scm_ArrayBuffer$, "scala.collection.mutable.ArrayBuffer$", ({
  di: 1,
  aj: 1,
  a4: 1,
  a0: 1,
  a: 1
}));
var $n_scm_ArrayBuffer$;
function $m_scm_ArrayBuffer$() {
  if ((!$n_scm_ArrayBuffer$)) {
    $n_scm_ArrayBuffer$ = new $c_scm_ArrayBuffer$();
  }
  return $n_scm_ArrayBuffer$;
}
/** @constructor */
function $c_scm_Buffer$() {
  this.eR = null;
  $ct_sc_SeqFactory$Delegate__sc_SeqFactory__(this, $m_sjs_js_WrappedArray$());
}
$p = $c_scm_Buffer$.prototype = new $h_sc_SeqFactory$Delegate();
$p.constructor = $c_scm_Buffer$;
/** @constructor */
function $h_scm_Buffer$() {
}
$h_scm_Buffer$.prototype = $p;
var $d_scm_Buffer$ = new $TypeData().i($c_scm_Buffer$, "scala.collection.mutable.Buffer$", ({
  dk: 1,
  cR: 1,
  a4: 1,
  a0: 1,
  a: 1
}));
var $n_scm_Buffer$;
function $m_scm_Buffer$() {
  if ((!$n_scm_Buffer$)) {
    $n_scm_Buffer$ = new $c_scm_Buffer$();
  }
  return $n_scm_Buffer$;
}
function $ct_scm_HashSet$HashSetIterator__scm_HashSet__($thiz, outer) {
  $thiz.de = outer;
  $thiz.bF = 0;
  $thiz.bh = null;
  $thiz.df = outer.a6.a.length;
  return $thiz;
}
/** @constructor */
function $c_scm_HashSet$HashSetIterator() {
  this.bF = 0;
  this.bh = null;
  this.df = 0;
  this.de = null;
}
$p = $c_scm_HashSet$HashSetIterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_scm_HashSet$HashSetIterator;
/** @constructor */
function $h_scm_HashSet$HashSetIterator() {
}
$h_scm_HashSet$HashSetIterator.prototype = $p;
$p.g = (function() {
  if ((this.bh !== null)) {
    return true;
  } else {
    while ((this.bF < this.df)) {
      var n = this.de.a6.a[this.bF];
      this.bF = ((1 + this.bF) | 0);
      if ((n !== null)) {
        this.bh = n;
        return true;
      }
    }
    return false;
  }
});
$p.e = (function() {
  if ((!this.g())) {
    return $m_sc_Iterator$().Q.e();
  } else {
    var r = this.f8(this.bh);
    this.bh = this.bh.a7;
    return r;
  }
});
function $f_s_reflect_ClassTag__equals__O__Z($thiz, x) {
  if ($is_s_reflect_ClassTag(x)) {
    var x$2 = $thiz.a8();
    var x$3 = x.a8();
    return (x$2 === x$3);
  } else {
    return false;
  }
}
function $ps_s_reflect_ClassTag__prettyprint$1__jl_Class__T(clazz) {
  return (clazz.r.Z ? (("Array[" + $ps_s_reflect_ClassTag__prettyprint$1__jl_Class__T(clazz.r.Q())) + "]") : clazz.r.N);
}
function $is_s_reflect_ClassTag(obj) {
  return (!(!((obj && obj.$classData) && obj.$classData.n.B)));
}
function $isArrayOf_s_reflect_ClassTag(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.B)));
}
/** @constructor */
function $c_sr_ScalaRunTime$$anon$1(x$2) {
  this.dh = 0;
  this.fR = 0;
  this.fS = null;
  this.fS = x$2;
  this.dh = 0;
  this.fR = x$2.ad();
}
$p = $c_sr_ScalaRunTime$$anon$1.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sr_ScalaRunTime$$anon$1;
/** @constructor */
function $h_sr_ScalaRunTime$$anon$1() {
}
$h_sr_ScalaRunTime$$anon$1.prototype = $p;
$p.g = (function() {
  return (this.dh < this.fR);
});
$p.e = (function() {
  var result = this.fS.ae(this.dh);
  this.dh = ((1 + this.dh) | 0);
  return result;
});
var $d_sr_ScalaRunTime$$anon$1 = new $TypeData().i($c_sr_ScalaRunTime$$anon$1, "scala.runtime.ScalaRunTime$$anon$1", ({
  em: 1,
  l: 1,
  o: 1,
  b: 1,
  c: 1
}));
/** @constructor */
function $c_sjs_js_ArrayOps$ArrayIterator(xs) {
  this.di = null;
  this.bG = 0;
  this.di = xs;
  this.bG = 0;
}
$p = $c_sjs_js_ArrayOps$ArrayIterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sjs_js_ArrayOps$ArrayIterator;
/** @constructor */
function $h_sjs_js_ArrayOps$ArrayIterator() {
}
$h_sjs_js_ArrayOps$ArrayIterator.prototype = $p;
$p.g = (function() {
  return (this.bG < (this.di.length | 0));
});
$p.e = (function() {
  if ((this.bG >= (this.di.length | 0))) {
    throw $ct_ju_NoSuchElementException__(new $c_ju_NoSuchElementException());
  }
  var r = this.di[this.bG];
  this.bG = ((1 + this.bG) | 0);
  return r;
});
$p.cd = (function(n) {
  if ((n > 0)) {
    this.bG = (Math.min((this.di.length | 0), ((this.bG + n) | 0)) | 0);
  }
  return this;
});
var $d_sjs_js_ArrayOps$ArrayIterator = new $TypeData().i($c_sjs_js_ArrayOps$ArrayIterator, "scala.scalajs.js.ArrayOps$ArrayIterator", ({
  eo: 1,
  l: 1,
  o: 1,
  b: 1,
  c: 1
}));
/** @constructor */
function $c_sjs_js_WrappedArray$() {
}
$p = $c_sjs_js_WrappedArray$.prototype = new $h_O();
$p.constructor = $c_sjs_js_WrappedArray$;
/** @constructor */
function $h_sjs_js_WrappedArray$() {
}
$h_sjs_js_WrappedArray$.prototype = $p;
$p.ia = (function(source) {
  return $f_scm_Growable__addAll__sc_IterableOnce__scm_Growable($ct_sjs_js_WrappedArray__(new $c_sjs_js_WrappedArray()), source).eg();
});
$p.dr = (function(source) {
  return this.ia(source);
});
var $d_sjs_js_WrappedArray$ = new $TypeData().i($c_sjs_js_WrappedArray$, "scala.scalajs.js.WrappedArray$", ({
  eq: 1,
  aj: 1,
  a4: 1,
  a0: 1,
  a: 1
}));
var $n_sjs_js_WrappedArray$;
function $m_sjs_js_WrappedArray$() {
  if ((!$n_sjs_js_WrappedArray$)) {
    $n_sjs_js_WrappedArray$ = new $c_sjs_js_WrappedArray$();
  }
  return $n_sjs_js_WrappedArray$;
}
function $isArrayOf_jl_ArrayIndexOutOfBoundsException(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bj)));
}
function $f_jl_Double__equals__O__Z($thiz, that) {
  return Object.is($thiz, that);
}
function $f_jl_Double__hashCode__I($thiz) {
  return $m_jl_FloatingPointBits$().fd($thiz);
}
function $f_jl_Double__toString__T($thiz) {
  return ("" + $thiz);
}
function $f_jl_Double__compareTo__O__I($thiz, o) {
  return $m_jl_Double$().f5($thiz, o);
}
function $isArrayOf_jl_Double(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.at)));
}
var $d_jl_Double = new $TypeData().i(0, "java.lang.Double", ({
  at: 1,
  S: 1,
  a: 1,
  O: 1,
  K: 1,
  a3: 1
}), ((x) => ((typeof x) === "number")));
function $f_jl_Float__equals__O__Z($thiz, that) {
  return Object.is($thiz, that);
}
function $f_jl_Float__hashCode__I($thiz) {
  var value = $thiz;
  return $m_jl_FloatingPointBits$().fd(value);
}
function $f_jl_Float__toString__T($thiz) {
  return ("" + $thiz);
}
function $f_jl_Float__compareTo__O__I($thiz, o) {
  return $m_jl_Double$().f5($thiz, o);
}
var $d_jl_Float = new $TypeData().i(0, "java.lang.Float", ({
  bq: 1,
  S: 1,
  a: 1,
  O: 1,
  K: 1,
  a3: 1
}), ((x) => $isFloat(x)));
function $f_jl_Integer__equals__O__Z($thiz, that) {
  return Object.is($thiz, that);
}
function $f_jl_Integer__hashCode__I($thiz) {
  return $thiz;
}
function $f_jl_Integer__toString__T($thiz) {
  return ("" + $thiz);
}
function $f_jl_Integer__compareTo__O__I($thiz, o) {
  return (($thiz === o) ? 0 : (($thiz < o) ? (-1) : 1));
}
var $d_jl_Integer = new $TypeData().i(0, "java.lang.Integer", ({
  bs: 1,
  S: 1,
  a: 1,
  O: 1,
  K: 1,
  a3: 1
}), ((x) => $isInt(x)));
function $f_jl_Long__equals__O__Z($thiz, that) {
  return ((that instanceof $c_RTLong) && (($thiz.c === that.c) && ($thiz.d === that.d)));
}
function $f_jl_Long__hashCode__I($thiz) {
  return ($thiz.c ^ $thiz.d);
}
function $f_jl_Long__toString__T($thiz) {
  return $m_RTLong$().gv($thiz.c, $thiz.d);
}
function $f_jl_Long__compareTo__O__I($thiz, o) {
  return $m_RTLong$().dt($thiz.c, $thiz.d, o.c, o.d);
}
function $isArrayOf_jl_Long(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.ax)));
}
var $d_jl_Long = new $TypeData().i(0, "java.lang.Long", ({
  ax: 1,
  S: 1,
  a: 1,
  O: 1,
  K: 1,
  a3: 1
}), ((x) => (x instanceof $c_RTLong)));
class $c_jl_NumberFormatException extends $c_jl_IllegalArgumentException {
  constructor(s) {
    super();
    $ct_jl_Throwable__T__jl_Throwable__Z__Z__(this, s, null, true, true);
  }
}
var $d_jl_NumberFormatException = new $TypeData().i($c_jl_NumberFormatException, "java.lang.NumberFormatException", ({
  bx: 1,
  au: 1,
  E: 1,
  D: 1,
  A: 1,
  a: 1
}));
function $f_T__hashCode__I($thiz) {
  var res = 0;
  var mul = 1;
  var i = (((-1) + $thiz.length) | 0);
  while ((i >= 0)) {
    res = ((res + Math.imul($thiz.charCodeAt(i), mul)) | 0);
    mul = Math.imul(31, mul);
    i = (((-1) + i) | 0);
  }
  return res;
}
function $f_T__equals__O__Z($thiz, that) {
  return ($thiz === that);
}
function $f_T__compareTo__T__I($thiz, anotherString) {
  var thisLength = $thiz.length;
  var strLength = anotherString.length;
  var minLength = ((thisLength < strLength) ? thisLength : strLength);
  var i = 0;
  while ((i !== minLength)) {
    var cmp = (($thiz.charCodeAt(i) - anotherString.charCodeAt(i)) | 0);
    if ((cmp !== 0)) {
      return cmp;
    }
    i = ((1 + i) | 0);
  }
  return ((thisLength - strLength) | 0);
}
function $f_T__toString__T($thiz) {
  return $thiz;
}
function $f_T__compareTo__O__I($thiz, o) {
  return $f_T__compareTo__T__I($thiz, o);
}
var $d_T = new $TypeData().i(0, "java.lang.String", ({
  bA: 1,
  a: 1,
  O: 1,
  ag: 1,
  K: 1,
  a3: 1
}), ((x) => ((typeof x) === "string")));
class $c_jl_StringIndexOutOfBoundsException extends $c_jl_IndexOutOfBoundsException {
  constructor() {
    super();
    $ct_jl_Throwable__T__jl_Throwable__Z__Z__(this, null, null, true, true);
  }
}
var $d_jl_StringIndexOutOfBoundsException = new $TypeData().i($c_jl_StringIndexOutOfBoundsException, "java.lang.StringIndexOutOfBoundsException", ({
  bD: 1,
  aw: 1,
  E: 1,
  D: 1,
  A: 1,
  a: 1
}));
/** @constructor */
function $c_s_None$() {
}
$p = $c_s_None$.prototype = new $h_s_Option();
$p.constructor = $c_s_None$;
/** @constructor */
function $h_s_None$() {
}
$h_s_None$.prototype = $p;
$p.ib = (function() {
  throw $ct_ju_NoSuchElementException__T__(new $c_ju_NoSuchElementException(), "None.get");
});
$p.af = (function() {
  return "None";
});
$p.ad = (function() {
  return 0;
});
$p.ae = (function(x$1) {
  return $m_sr_Statics$().eb(x$1);
});
$p.av = (function() {
  return new $c_sr_ScalaRunTime$$anon$1(this);
});
$p.x = (function() {
  return 2433880;
});
$p.A = (function() {
  return "None";
});
$p.ds = (function() {
  this.ib();
});
var $d_s_None$ = new $TypeData().i($c_s_None$, "scala.None$", ({
  cl: 1,
  aD: 1,
  b: 1,
  F: 1,
  d: 1,
  a: 1
}));
var $n_s_None$;
function $m_s_None$() {
  if ((!$n_s_None$)) {
    $n_s_None$ = new $c_s_None$();
  }
  return $n_s_None$;
}
/** @constructor */
function $c_s_Some(value) {
  this.bP = null;
  this.bP = value;
}
$p = $c_s_Some.prototype = new $h_s_Option();
$p.constructor = $c_s_Some;
/** @constructor */
function $h_s_Some() {
}
$h_s_Some.prototype = $p;
$p.ds = (function() {
  return this.bP;
});
$p.af = (function() {
  return "Some";
});
$p.ad = (function() {
  return 1;
});
$p.ae = (function(x$1) {
  return ((x$1 === 0) ? this.bP : $m_sr_Statics$().eb(x$1));
});
$p.av = (function() {
  return new $c_sr_ScalaRunTime$$anon$1(this);
});
$p.x = (function() {
  return $m_s_util_hashing_MurmurHash3$().cy(this, (-889275714), false);
});
$p.A = (function() {
  return $m_sr_ScalaRunTime$().cc(this);
});
$p.p = (function(x$1) {
  return ((this === x$1) || ((x$1 instanceof $c_s_Some) && $m_sr_BoxesRunTime$().al(this.bP, x$1.bP)));
});
function $isArrayOf_s_Some(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.aE)));
}
var $d_s_Some = new $TypeData().i($c_s_Some, "scala.Some", ({
  aE: 1,
  aD: 1,
  b: 1,
  F: 1,
  d: 1,
  a: 1
}));
/** @constructor */
function $c_sc_AbstractIterable() {
}
$p = $c_sc_AbstractIterable.prototype = new $h_O();
$p.constructor = $c_sc_AbstractIterable;
/** @constructor */
function $h_sc_AbstractIterable() {
}
$h_sc_AbstractIterable.prototype = $p;
$p.aS = (function() {
  return this.aT();
});
$p.dq = (function(f) {
  $f_sc_IterableOnceOps__foreach__F1__V(this, f);
});
$p.i5 = (function(p) {
  return $f_sc_IterableOnceOps__forall__F1__Z(this, p);
});
$p.dp = (function(z, op) {
  return $f_sc_IterableOnceOps__foldLeft__O__F2__O(this, z, op);
});
$p.fe = (function(op) {
  return $f_sc_IterableOnceOps__reduceLeft__F2__O(this, op);
});
$p.ac = (function(xs, start, len) {
  return $f_sc_IterableOnceOps__copyToArray__O__I__I__I(this, xs, start, len);
});
$p.dl = (function(b, start, sep, end) {
  return $f_sc_IterableOnceOps__addString__scm_StringBuilder__T__T__T__scm_StringBuilder(this, b, start, sep, end);
});
function $ct_sc_ArrayOps$ArrayIterator__O__($thiz, xs) {
  $thiz.ay = xs;
  $thiz.k = 0;
  $thiz.ap = $m_jl_reflect_Array$().X($thiz.ay);
  return $thiz;
}
/** @constructor */
function $c_sc_ArrayOps$ArrayIterator() {
  this.ay = null;
  this.k = 0;
  this.ap = 0;
}
$p = $c_sc_ArrayOps$ArrayIterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sc_ArrayOps$ArrayIterator;
/** @constructor */
function $h_sc_ArrayOps$ArrayIterator() {
}
$h_sc_ArrayOps$ArrayIterator.prototype = $p;
$p.E = (function() {
  return ((this.ap - this.k) | 0);
});
$p.g = (function() {
  return (this.k < this.ap);
});
$p.e = (function() {
  if ((this.k >= $m_jl_reflect_Array$().X(this.ay))) {
    $m_sc_Iterator$().Q.e();
  }
  var r = $m_sr_ScalaRunTime$().L(this.ay, this.k);
  this.k = ((1 + this.k) | 0);
  return r;
});
$p.cd = (function(n) {
  if ((n > 0)) {
    var newPos = ((this.k + n) | 0);
    if ((newPos < 0)) {
      var $x_1 = this.ap;
    } else {
      var a = this.ap;
      var $x_1 = ((a < newPos) ? a : newPos);
    }
    this.k = $x_1;
  }
  return this;
});
var $d_sc_ArrayOps$ArrayIterator = new $TypeData().i($c_sc_ArrayOps$ArrayIterator, "scala.collection.ArrayOps$ArrayIterator", ({
  L: 1,
  l: 1,
  o: 1,
  b: 1,
  c: 1,
  a: 1
}));
function $p_sc_IndexedSeqView$IndexedSeqViewIterator__formatRange$1__I__I($thiz, value) {
  return ((value < 0) ? 0 : ((value > $thiz.az) ? $thiz.az : value));
}
function $ct_sc_IndexedSeqView$IndexedSeqViewIterator__sc_IndexedSeqView__($thiz, self) {
  $thiz.eP = self;
  $thiz.bb = 0;
  $thiz.az = self.h();
  return $thiz;
}
/** @constructor */
function $c_sc_IndexedSeqView$IndexedSeqViewIterator() {
  this.eP = null;
  this.bb = 0;
  this.az = 0;
}
$p = $c_sc_IndexedSeqView$IndexedSeqViewIterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sc_IndexedSeqView$IndexedSeqViewIterator;
/** @constructor */
function $h_sc_IndexedSeqView$IndexedSeqViewIterator() {
}
$h_sc_IndexedSeqView$IndexedSeqViewIterator.prototype = $p;
$p.E = (function() {
  return this.az;
});
$p.g = (function() {
  return (this.az > 0);
});
$p.e = (function() {
  if ((this.az > 0)) {
    var r = this.eP.l(this.bb);
    this.bb = ((1 + this.bb) | 0);
    this.az = (((-1) + this.az) | 0);
    return r;
  } else {
    return $m_sc_Iterator$().Q.e();
  }
});
$p.cd = (function(n) {
  if ((n > 0)) {
    this.bb = ((this.bb + n) | 0);
    var b = ((this.az - n) | 0);
    this.az = ((b < 0) ? 0 : b);
  }
  return this;
});
$p.dv = (function(from, until) {
  var formatFrom = $p_sc_IndexedSeqView$IndexedSeqViewIterator__formatRange$1__I__I(this, from);
  var formatUntil = $p_sc_IndexedSeqView$IndexedSeqViewIterator__formatRange$1__I__I(this, until);
  var b = ((formatUntil - formatFrom) | 0);
  this.az = ((b < 0) ? 0 : b);
  this.bb = ((this.bb + formatFrom) | 0);
  return this;
});
var $d_sc_IndexedSeqView$IndexedSeqViewIterator = new $TypeData().i($c_sc_IndexedSeqView$IndexedSeqViewIterator, "scala.collection.IndexedSeqView$IndexedSeqViewIterator", ({
  aK: 1,
  l: 1,
  o: 1,
  b: 1,
  c: 1,
  a: 1
}));
function $p_sci_ArraySeq$__emptyImpl$lzycompute__sci_ArraySeq$ofRef($thiz) {
  if ((!$thiz.eS)) {
    $thiz.eT = new $c_sci_ArraySeq$ofRef(new $ac_O(0));
    $thiz.eS = true;
  }
  return $thiz.eT;
}
function $p_sci_ArraySeq$__emptyImpl__sci_ArraySeq$ofRef($thiz) {
  return ((!$thiz.eS) ? $p_sci_ArraySeq$__emptyImpl$lzycompute__sci_ArraySeq$ofRef($thiz) : $thiz.eT);
}
/** @constructor */
function $c_sci_ArraySeq$() {
  this.eT = null;
  this.gP = null;
  this.eS = false;
  $n_sci_ArraySeq$ = this;
  this.gP = new $c_sc_ClassTagSeqFactory$AnySeqDelegate(this);
}
$p = $c_sci_ArraySeq$.prototype = new $h_O();
$p.constructor = $c_sci_ArraySeq$;
/** @constructor */
function $h_sci_ArraySeq$() {
}
$h_sci_ArraySeq$.prototype = $p;
$p.i8 = (function(it, tag) {
  return ((it instanceof $c_sci_ArraySeq) ? it : this.j3($m_s_Array$().i7(it, tag)));
});
$p.j3 = (function(x) {
  if ((x === null)) {
    return null;
  } else if ((x instanceof $ac_O)) {
    return new $c_sci_ArraySeq$ofRef(x);
  } else if ((x instanceof $ac_I)) {
    return new $c_sci_ArraySeq$ofInt(x);
  } else if ((x instanceof $ac_D)) {
    return new $c_sci_ArraySeq$ofDouble(x);
  } else if ((x instanceof $ac_J)) {
    return new $c_sci_ArraySeq$ofLong(x);
  } else if ((x instanceof $ac_F)) {
    return new $c_sci_ArraySeq$ofFloat(x);
  } else if ((x instanceof $ac_C)) {
    return new $c_sci_ArraySeq$ofChar(x);
  } else if ((x instanceof $ac_B)) {
    return new $c_sci_ArraySeq$ofByte(x);
  } else if ((x instanceof $ac_S)) {
    return new $c_sci_ArraySeq$ofShort(x);
  } else if ((x instanceof $ac_Z)) {
    return new $c_sci_ArraySeq$ofBoolean(x);
  } else if ($isArrayOf_jl_Void(x, 1)) {
    return new $c_sci_ArraySeq$ofUnit(x);
  } else {
    throw new $c_s_MatchError(x);
  }
});
$p.i6 = (function(it, evidence$5) {
  return this.i8(it, evidence$5);
});
var $d_sci_ArraySeq$ = new $TypeData().i($c_sci_ArraySeq$, "scala.collection.immutable.ArraySeq$", ({
  cX: 1,
  cU: 1,
  cF: 1,
  cD: 1,
  cH: 1,
  a: 1
}));
var $n_sci_ArraySeq$;
function $m_sci_ArraySeq$() {
  if ((!$n_sci_ArraySeq$)) {
    $n_sci_ArraySeq$ = new $c_sci_ArraySeq$();
  }
  return $n_sci_ArraySeq$;
}
function $is_sci_Iterable(obj) {
  return (!(!((obj && obj.$classData) && obj.$classData.n.t)));
}
function $isArrayOf_sci_Iterable(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.t)));
}
function $p_sci_NewVectorIterator__advanceSlice__V($thiz) {
  if (($thiz.ar <= $thiz.Z)) {
    $m_sc_Iterator$().Q.e();
  }
  $thiz.bC = ((1 + $thiz.bC) | 0);
  var slice = $thiz.eV.b6($thiz.bC);
  while ((slice.a.length === 0)) {
    $thiz.bC = ((1 + $thiz.bC) | 0);
    slice = $thiz.eV.b6($thiz.bC);
  }
  $thiz.cT = $thiz.bS;
  var count = $thiz.fG;
  var idx = $thiz.bC;
  var c = ((count / 2) | 0);
  var a = ((idx - c) | 0);
  $thiz.bB = ((((1 + c) | 0) - ((a < 0) ? ((-a) | 0) : a)) | 0);
  var x1 = $thiz.bB;
  switch (x1) {
    case 1: {
      $thiz.a3 = slice;
      break;
    }
    case 2: {
      $thiz.a4 = slice;
      break;
    }
    case 3: {
      $thiz.ah = slice;
      break;
    }
    case 4: {
      $thiz.aQ = slice;
      break;
    }
    case 5: {
      $thiz.bR = slice;
      break;
    }
    case 6: {
      $thiz.eU = slice;
      break;
    }
    default: {
      throw new $c_s_MatchError(x1);
    }
  }
  $thiz.bS = (($thiz.cT + Math.imul(slice.a.length, (1 << Math.imul(5, (((-1) + $thiz.bB) | 0))))) | 0);
  if (($thiz.bS > $thiz.bf)) {
    $thiz.bS = $thiz.bf;
  }
  if (($thiz.bB > 1)) {
    $thiz.cs = (((-1) + (1 << Math.imul(5, $thiz.bB))) | 0);
  }
}
function $p_sci_NewVectorIterator__advance__V($thiz) {
  var pos = (((($thiz.Z - $thiz.ar) | 0) + $thiz.bf) | 0);
  if ((pos === $thiz.bS)) {
    $p_sci_NewVectorIterator__advanceSlice__V($thiz);
  }
  if (($thiz.bB > 1)) {
    var io = ((pos - $thiz.cT) | 0);
    $p_sci_NewVectorIterator__advanceA__I__I__V($thiz, io, ($thiz.cs ^ io));
    $thiz.cs = io;
  }
  $thiz.ar = (($thiz.ar - $thiz.Z) | 0);
  var a = $thiz.a3.a.length;
  var b = $thiz.ar;
  $thiz.be = ((a < b) ? a : b);
  $thiz.Z = 0;
}
function $p_sci_NewVectorIterator__advanceA__I__I__V($thiz, io, xor) {
  if ((xor < 1024)) {
    $thiz.a3 = $thiz.a4.a[(31 & ((io >>> 5) | 0))];
  } else if ((xor < 32768)) {
    $thiz.a4 = $thiz.ah.a[(31 & ((io >>> 10) | 0))];
    $thiz.a3 = $thiz.a4.a[0];
  } else if ((xor < 1048576)) {
    $thiz.ah = $thiz.aQ.a[(31 & ((io >>> 15) | 0))];
    $thiz.a4 = $thiz.ah.a[0];
    $thiz.a3 = $thiz.a4.a[0];
  } else if ((xor < 33554432)) {
    $thiz.aQ = $thiz.bR.a[(31 & ((io >>> 20) | 0))];
    $thiz.ah = $thiz.aQ.a[0];
    $thiz.a4 = $thiz.ah.a[0];
    $thiz.a3 = $thiz.a4.a[0];
  } else {
    $thiz.bR = $thiz.eU.a[((io >>> 25) | 0)];
    $thiz.aQ = $thiz.bR.a[0];
    $thiz.ah = $thiz.aQ.a[0];
    $thiz.a4 = $thiz.ah.a[0];
    $thiz.a3 = $thiz.a4.a[0];
  }
}
function $p_sci_NewVectorIterator__setA__I__I__V($thiz, io, xor) {
  if ((xor < 1024)) {
    $thiz.a3 = $thiz.a4.a[(31 & ((io >>> 5) | 0))];
  } else if ((xor < 32768)) {
    $thiz.a4 = $thiz.ah.a[(31 & ((io >>> 10) | 0))];
    $thiz.a3 = $thiz.a4.a[(31 & ((io >>> 5) | 0))];
  } else if ((xor < 1048576)) {
    $thiz.ah = $thiz.aQ.a[(31 & ((io >>> 15) | 0))];
    $thiz.a4 = $thiz.ah.a[(31 & ((io >>> 10) | 0))];
    $thiz.a3 = $thiz.a4.a[(31 & ((io >>> 5) | 0))];
  } else if ((xor < 33554432)) {
    $thiz.aQ = $thiz.bR.a[(31 & ((io >>> 20) | 0))];
    $thiz.ah = $thiz.aQ.a[(31 & ((io >>> 15) | 0))];
    $thiz.a4 = $thiz.ah.a[(31 & ((io >>> 10) | 0))];
    $thiz.a3 = $thiz.a4.a[(31 & ((io >>> 5) | 0))];
  } else {
    $thiz.bR = $thiz.eU.a[((io >>> 25) | 0)];
    $thiz.aQ = $thiz.bR.a[(31 & ((io >>> 20) | 0))];
    $thiz.ah = $thiz.aQ.a[(31 & ((io >>> 15) | 0))];
    $thiz.a4 = $thiz.ah.a[(31 & ((io >>> 10) | 0))];
    $thiz.a3 = $thiz.a4.a[(31 & ((io >>> 5) | 0))];
  }
}
/** @constructor */
function $c_sci_NewVectorIterator(v, totalLength, sliceCount) {
  this.eV = null;
  this.bf = 0;
  this.fG = 0;
  this.a3 = null;
  this.a4 = null;
  this.ah = null;
  this.aQ = null;
  this.bR = null;
  this.eU = null;
  this.be = 0;
  this.Z = 0;
  this.cs = 0;
  this.ar = 0;
  this.bC = 0;
  this.bB = 0;
  this.cT = 0;
  this.bS = 0;
  this.eV = v;
  this.bf = totalLength;
  this.fG = sliceCount;
  this.a3 = v.s;
  this.be = this.a3.a.length;
  this.Z = 0;
  this.cs = 0;
  this.ar = this.bf;
  this.bC = 0;
  this.bB = 1;
  this.cT = 0;
  this.bS = this.be;
}
$p = $c_sci_NewVectorIterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sci_NewVectorIterator;
/** @constructor */
function $h_sci_NewVectorIterator() {
}
$h_sci_NewVectorIterator.prototype = $p;
$p.E = (function() {
  return ((this.ar - this.Z) | 0);
});
$p.g = (function() {
  return (this.ar > this.Z);
});
$p.e = (function() {
  if ((this.Z === this.be)) {
    $p_sci_NewVectorIterator__advance__V(this);
  }
  var r = this.a3.a[this.Z];
  this.Z = ((1 + this.Z) | 0);
  return r;
});
$p.cd = (function(n) {
  if ((n > 0)) {
    var oldpos = ((((this.Z - this.ar) | 0) + this.bf) | 0);
    var a = ((oldpos + n) | 0);
    var b = this.bf;
    var newpos = ((a < b) ? a : b);
    if ((newpos === this.bf)) {
      this.Z = 0;
      this.ar = 0;
      this.be = 0;
    } else {
      while ((newpos >= this.bS)) {
        $p_sci_NewVectorIterator__advanceSlice__V(this);
      }
      var io = ((newpos - this.cT) | 0);
      if ((this.bB > 1)) {
        $p_sci_NewVectorIterator__setA__I__I__V(this, io, (this.cs ^ io));
        this.cs = io;
      }
      this.be = this.a3.a.length;
      this.Z = (31 & io);
      this.ar = ((this.Z + ((this.bf - newpos) | 0)) | 0);
      if ((this.be > this.ar)) {
        this.be = this.ar;
      }
    }
  }
  return this;
});
$p.ac = (function(xs, start, len) {
  var xsLen = $m_jl_reflect_Array$().X(xs);
  var srcLen = ((this.ar - this.Z) | 0);
  var x = ((len < srcLen) ? len : srcLen);
  var y = ((xsLen - start) | 0);
  var x$1 = ((x < y) ? x : y);
  var total = ((x$1 > 0) ? x$1 : 0);
  var copied = 0;
  var isBoxed = (xs instanceof $ac_O);
  while ((copied < total)) {
    if ((this.Z === this.be)) {
      $p_sci_NewVectorIterator__advance__V(this);
    }
    var a = ((total - copied) | 0);
    var b = ((this.a3.a.length - this.Z) | 0);
    var count = ((a < b) ? a : b);
    if (isBoxed) {
      var src = this.a3;
      var srcPos = this.Z;
      var destPos = ((start + copied) | 0);
      src.j(srcPos, xs, destPos, count);
    } else {
      $m_s_Array$().bl(this.a3, this.Z, xs, ((start + copied) | 0), count);
    }
    this.Z = ((this.Z + count) | 0);
    copied = ((copied + count) | 0);
  }
  return total;
});
var $d_sci_NewVectorIterator = new $TypeData().i($c_sci_NewVectorIterator, "scala.collection.immutable.NewVectorIterator", ({
  d1: 1,
  l: 1,
  o: 1,
  b: 1,
  c: 1,
  N: 1
}));
/** @constructor */
function $c_sci_RangeIterator(start, step, lastElement, initiallyEmpty) {
  this.ct = 0;
  this.bW = 0;
  this.bU = false;
  this.bV = 0;
  this.ct = step;
  this.bW = lastElement;
  this.bU = (!initiallyEmpty);
  this.bV = start;
}
$p = $c_sci_RangeIterator.prototype = new $h_sc_AbstractIterator();
$p.constructor = $c_sci_RangeIterator;
/** @constructor */
function $h_sci_RangeIterator() {
}
$h_sci_RangeIterator.prototype = $p;
$p.E = (function() {
  return (this.bU ? ((1 + $intDiv(((this.bW - this.bV) | 0), this.ct)) | 0) : 0);
});
$p.g = (function() {
  return this.bU;
});
$p.iq = (function() {
  if ((!this.bU)) {
    $m_sc_Iterator$().Q.e();
  }
  var value = this.bV;
  this.bU = (value !== this.bW);
  this.bV = ((value + this.ct) | 0);
  return value;
});
$p.cd = (function(n) {
  if ((n > 0)) {
    var value = this.bV;
    var hi = (value >> 31);
    var value$1 = Math.imul(this.ct, n);
    var hi$1 = (value$1 >> 31);
    var lo = ((value + value$1) | 0);
    var hi$2 = ((((-2147483648) ^ lo) < ((-2147483648) ^ value)) ? ((1 + ((hi + hi$1) | 0)) | 0) : ((hi + hi$1) | 0));
    if ((this.ct > 0)) {
      var value$2 = this.bW;
      var hi$3 = (value$2 >> 31);
      if (((hi$3 === hi$2) ? (((-2147483648) ^ value$2) < ((-2147483648) ^ lo)) : (hi$3 < hi$2))) {
        var this$6__lo = value$2;
        var this$6__hi = hi$3;
      } else {
        var this$6__lo = lo;
        var this$6__hi = hi$2;
      }
      this.bV = this$6__lo;
      var value$3 = this.bW;
      var hi$4 = (value$3 >> 31);
      this.bU = ((hi$2 === hi$4) ? (((-2147483648) ^ lo) <= ((-2147483648) ^ value$3)) : (hi$2 < hi$4));
    } else if ((this.ct < 0)) {
      var value$4 = this.bW;
      var hi$5 = (value$4 >> 31);
      if (((hi$5 === hi$2) ? (((-2147483648) ^ value$4) > ((-2147483648) ^ lo)) : (hi$5 > hi$2))) {
        var this$10__lo = value$4;
        var this$10__hi = hi$5;
      } else {
        var this$10__lo = lo;
        var this$10__hi = hi$2;
      }
      this.bV = this$10__lo;
      var value$5 = this.bW;
      var hi$6 = (value$5 >> 31);
      this.bU = ((hi$2 === hi$6) ? (((-2147483648) ^ lo) >= ((-2147483648) ^ value$5)) : (hi$2 > hi$6));
    }
  }
  return this;
});
$p.e = (function() {
  return this.iq();
});
var $d_sci_RangeIterator = new $TypeData().i($c_sci_RangeIterator, "scala.collection.immutable.RangeIterator", ({
  d6: 1,
  l: 1,
  o: 1,
  b: 1,
  c: 1,
  a: 1
}));
/** @constructor */
function $c_scm_HashSet$$anon$1(outer) {
  this.bF = 0;
  this.bh = null;
  this.df = 0;
  this.de = null;
  $ct_scm_HashSet$HashSetIterator__scm_HashSet__(this, outer);
}
$p = $c_scm_HashSet$$anon$1.prototype = new $h_scm_HashSet$HashSetIterator();
$p.constructor = $c_scm_HashSet$$anon$1;
/** @constructor */
function $h_scm_HashSet$$anon$1() {
}
$h_scm_HashSet$$anon$1.prototype = $p;
$p.f8 = (function(nd) {
  return nd.cu;
});
var $d_scm_HashSet$$anon$1 = new $TypeData().i($c_scm_HashSet$$anon$1, "scala.collection.mutable.HashSet$$anon$1", ({
  dm: 1,
  am: 1,
  l: 1,
  o: 1,
  b: 1,
  c: 1
}));
/** @constructor */
function $c_scm_HashSet$$anon$2(outer) {
  this.bF = 0;
  this.bh = null;
  this.df = 0;
  this.de = null;
  $ct_scm_HashSet$HashSetIterator__scm_HashSet__(this, outer);
}
$p = $c_scm_HashSet$$anon$2.prototype = new $h_scm_HashSet$HashSetIterator();
$p.constructor = $c_scm_HashSet$$anon$2;
/** @constructor */
function $h_scm_HashSet$$anon$2() {
}
$h_scm_HashSet$$anon$2.prototype = $p;
$p.f8 = (function(nd) {
  return nd;
});
var $d_scm_HashSet$$anon$2 = new $TypeData().i($c_scm_HashSet$$anon$2, "scala.collection.mutable.HashSet$$anon$2", ({
  dn: 1,
  am: 1,
  l: 1,
  o: 1,
  b: 1,
  c: 1
}));
/** @constructor */
function $c_scm_HashSet$$anon$3(outer) {
  this.bF = 0;
  this.bh = null;
  this.df = 0;
  this.de = null;
  this.f0 = 0;
  this.fN = null;
  this.fN = outer;
  $ct_scm_HashSet$HashSetIterator__scm_HashSet__(this, outer);
  this.f0 = 0;
}
$p = $c_scm_HashSet$$anon$3.prototype = new $h_scm_HashSet$HashSetIterator();
$p.constructor = $c_scm_HashSet$$anon$3;
/** @constructor */
function $h_scm_HashSet$$anon$3() {
}
$h_scm_HashSet$$anon$3.prototype = $p;
$p.x = (function() {
  return this.f0;
});
$p.f8 = (function(nd) {
  this.f0 = this.fN.eh(nd.bi);
  return this;
});
var $d_scm_HashSet$$anon$3 = new $TypeData().i($c_scm_HashSet$$anon$3, "scala.collection.mutable.HashSet$$anon$3", ({
  dp: 1,
  am: 1,
  l: 1,
  o: 1,
  b: 1,
  c: 1
}));
/** @constructor */
function $c_s_reflect_ClassTag$GenericClassTag(runtimeClass) {
  this.dg = null;
  this.dg = runtimeClass;
}
$p = $c_s_reflect_ClassTag$GenericClassTag.prototype = new $h_O();
$p.constructor = $c_s_reflect_ClassTag$GenericClassTag;
/** @constructor */
function $h_s_reflect_ClassTag$GenericClassTag() {
}
$h_s_reflect_ClassTag$GenericClassTag.prototype = $p;
$p.p = (function(x) {
  return $f_s_reflect_ClassTag__equals__O__Z(this, x);
});
$p.x = (function() {
  return $m_sr_Statics$().H(this.dg);
});
$p.A = (function() {
  return $ps_s_reflect_ClassTag__prettyprint$1__jl_Class__T(this.dg);
});
$p.a8 = (function() {
  return this.dg;
});
$p.ab = (function(len) {
  return this.dg.r.U(len);
});
var $d_s_reflect_ClassTag$GenericClassTag = new $TypeData().i($c_s_reflect_ClassTag$GenericClassTag, "scala.reflect.ClassTag$GenericClassTag", ({
  dO: 1,
  B: 1,
  G: 1,
  H: 1,
  a: 1,
  d: 1
}));
/** @constructor */
function $c_sc_ArrayOps$ArrayIterator$mcB$sp(xs$mcB$sp) {
  this.ay = null;
  this.k = 0;
  this.ap = 0;
  this.eF = null;
  this.eF = xs$mcB$sp;
  $ct_sc_ArrayOps$ArrayIterator__O__(this, xs$mcB$sp);
}
$p = $c_sc_ArrayOps$ArrayIterator$mcB$sp.prototype = new $h_sc_ArrayOps$ArrayIterator();
$p.constructor = $c_sc_ArrayOps$ArrayIterator$mcB$sp;
/** @constructor */
function $h_sc_ArrayOps$ArrayIterator$mcB$sp() {
}
$h_sc_ArrayOps$ArrayIterator$mcB$sp.prototype = $p;
$p.ir = (function() {
  if ((this.k >= this.eF.a.length)) {
    $m_sc_Iterator$().Q.e();
  }
  var r = this.eF.a[this.k];
  this.k = ((1 + this.k) | 0);
  return r;
});
$p.e = (function() {
  return this.ir();
});
var $d_sc_ArrayOps$ArrayIterator$mcB$sp = new $TypeData().i($c_sc_ArrayOps$ArrayIterator$mcB$sp, "scala.collection.ArrayOps$ArrayIterator$mcB$sp", ({
  ct: 1,
  L: 1,
  l: 1,
  o: 1,
  b: 1,
  c: 1,
  a: 1
}));
/** @constructor */
function $c_sc_ArrayOps$ArrayIterator$mcC$sp(xs$mcC$sp) {
  this.ay = null;
  this.k = 0;
  this.ap = 0;
  this.eG = null;
  this.eG = xs$mcC$sp;
  $ct_sc_ArrayOps$ArrayIterator__O__(this, xs$mcC$sp);
}
$p = $c_sc_ArrayOps$ArrayIterator$mcC$sp.prototype = new $h_sc_ArrayOps$ArrayIterator();
$p.constructor = $c_sc_ArrayOps$ArrayIterator$mcC$sp;
/** @constructor */
function $h_sc_ArrayOps$ArrayIterator$mcC$sp() {
}
$h_sc_ArrayOps$ArrayIterator$mcC$sp.prototype = $p;
$p.is = (function() {
  if ((this.k >= this.eG.a.length)) {
    $m_sc_Iterator$().Q.e();
  }
  var r = this.eG.a[this.k];
  this.k = ((1 + this.k) | 0);
  return r;
});
$p.e = (function() {
  return $bC(this.is());
});
var $d_sc_ArrayOps$ArrayIterator$mcC$sp = new $TypeData().i($c_sc_ArrayOps$ArrayIterator$mcC$sp, "scala.collection.ArrayOps$ArrayIterator$mcC$sp", ({
  cu: 1,
  L: 1,
  l: 1,
  o: 1,
  b: 1,
  c: 1,
  a: 1
}));
/** @constructor */
function $c_sc_ArrayOps$ArrayIterator$mcD$sp(xs$mcD$sp) {
  this.ay = null;
  this.k = 0;
  this.ap = 0;
  this.eH = null;
  this.eH = xs$mcD$sp;
  $ct_sc_ArrayOps$ArrayIterator__O__(this, xs$mcD$sp);
}
$p = $c_sc_ArrayOps$ArrayIterator$mcD$sp.prototype = new $h_sc_ArrayOps$ArrayIterator();
$p.constructor = $c_sc_ArrayOps$ArrayIterator$mcD$sp;
/** @constructor */
function $h_sc_ArrayOps$ArrayIterator$mcD$sp() {
}
$h_sc_ArrayOps$ArrayIterator$mcD$sp.prototype = $p;
$p.it = (function() {
  if ((this.k >= this.eH.a.length)) {
    $m_sc_Iterator$().Q.e();
  }
  var r = this.eH.a[this.k];
  this.k = ((1 + this.k) | 0);
  return r;
});
$p.e = (function() {
  return this.it();
});
var $d_sc_ArrayOps$ArrayIterator$mcD$sp = new $TypeData().i($c_sc_ArrayOps$ArrayIterator$mcD$sp, "scala.collection.ArrayOps$ArrayIterator$mcD$sp", ({
  cv: 1,
  L: 1,
  l: 1,
  o: 1,
  b: 1,
  c: 1,
  a: 1
}));
/** @constructor */
function $c_sc_ArrayOps$ArrayIterator$mcF$sp(xs$mcF$sp) {
  this.ay = null;
  this.k = 0;
  this.ap = 0;
  this.eI = null;
  this.eI = xs$mcF$sp;
  $ct_sc_ArrayOps$ArrayIterator__O__(this, xs$mcF$sp);
}
$p = $c_sc_ArrayOps$ArrayIterator$mcF$sp.prototype = new $h_sc_ArrayOps$ArrayIterator();
$p.constructor = $c_sc_ArrayOps$ArrayIterator$mcF$sp;
/** @constructor */
function $h_sc_ArrayOps$ArrayIterator$mcF$sp() {
}
$h_sc_ArrayOps$ArrayIterator$mcF$sp.prototype = $p;
$p.iu = (function() {
  if ((this.k >= this.eI.a.length)) {
    $m_sc_Iterator$().Q.e();
  }
  var r = this.eI.a[this.k];
  this.k = ((1 + this.k) | 0);
  return r;
});
$p.e = (function() {
  return this.iu();
});
var $d_sc_ArrayOps$ArrayIterator$mcF$sp = new $TypeData().i($c_sc_ArrayOps$ArrayIterator$mcF$sp, "scala.collection.ArrayOps$ArrayIterator$mcF$sp", ({
  cw: 1,
  L: 1,
  l: 1,
  o: 1,
  b: 1,
  c: 1,
  a: 1
}));
/** @constructor */
function $c_sc_ArrayOps$ArrayIterator$mcI$sp(xs$mcI$sp) {
  this.ay = null;
  this.k = 0;
  this.ap = 0;
  this.eJ = null;
  this.eJ = xs$mcI$sp;
  $ct_sc_ArrayOps$ArrayIterator__O__(this, xs$mcI$sp);
}
$p = $c_sc_ArrayOps$ArrayIterator$mcI$sp.prototype = new $h_sc_ArrayOps$ArrayIterator();
$p.constructor = $c_sc_ArrayOps$ArrayIterator$mcI$sp;
/** @constructor */
function $h_sc_ArrayOps$ArrayIterator$mcI$sp() {
}
$h_sc_ArrayOps$ArrayIterator$mcI$sp.prototype = $p;
$p.iv = (function() {
  if ((this.k >= this.eJ.a.length)) {
    $m_sc_Iterator$().Q.e();
  }
  var r = this.eJ.a[this.k];
  this.k = ((1 + this.k) | 0);
  return r;
});
$p.e = (function() {
  return this.iv();
});
var $d_sc_ArrayOps$ArrayIterator$mcI$sp = new $TypeData().i($c_sc_ArrayOps$ArrayIterator$mcI$sp, "scala.collection.ArrayOps$ArrayIterator$mcI$sp", ({
  cx: 1,
  L: 1,
  l: 1,
  o: 1,
  b: 1,
  c: 1,
  a: 1
}));
/** @constructor */
function $c_sc_ArrayOps$ArrayIterator$mcJ$sp(xs$mcJ$sp) {
  this.ay = null;
  this.k = 0;
  this.ap = 0;
  this.eK = null;
  this.eK = xs$mcJ$sp;
  $ct_sc_ArrayOps$ArrayIterator__O__(this, xs$mcJ$sp);
}
$p = $c_sc_ArrayOps$ArrayIterator$mcJ$sp.prototype = new $h_sc_ArrayOps$ArrayIterator();
$p.constructor = $c_sc_ArrayOps$ArrayIterator$mcJ$sp;
/** @constructor */
function $h_sc_ArrayOps$ArrayIterator$mcJ$sp() {
}
$h_sc_ArrayOps$ArrayIterator$mcJ$sp.prototype = $p;
$p.iw = (function() {
  if ((this.k >= this.eK.a.length)) {
    $m_sc_Iterator$().Q.e();
  }
  var t = this.eK.a[this.k];
  var lo = t.c;
  var hi = t.d;
  this.k = ((1 + this.k) | 0);
  return new $c_RTLong(lo, hi);
});
$p.e = (function() {
  return this.iw();
});
var $d_sc_ArrayOps$ArrayIterator$mcJ$sp = new $TypeData().i($c_sc_ArrayOps$ArrayIterator$mcJ$sp, "scala.collection.ArrayOps$ArrayIterator$mcJ$sp", ({
  cy: 1,
  L: 1,
  l: 1,
  o: 1,
  b: 1,
  c: 1,
  a: 1
}));
/** @constructor */
function $c_sc_ArrayOps$ArrayIterator$mcS$sp(xs$mcS$sp) {
  this.ay = null;
  this.k = 0;
  this.ap = 0;
  this.eL = null;
  this.eL = xs$mcS$sp;
  $ct_sc_ArrayOps$ArrayIterator__O__(this, xs$mcS$sp);
}
$p = $c_sc_ArrayOps$ArrayIterator$mcS$sp.prototype = new $h_sc_ArrayOps$ArrayIterator();
$p.constructor = $c_sc_ArrayOps$ArrayIterator$mcS$sp;
/** @constructor */
function $h_sc_ArrayOps$ArrayIterator$mcS$sp() {
}
$h_sc_ArrayOps$ArrayIterator$mcS$sp.prototype = $p;
$p.ix = (function() {
  if ((this.k >= this.eL.a.length)) {
    $m_sc_Iterator$().Q.e();
  }
  var r = this.eL.a[this.k];
  this.k = ((1 + this.k) | 0);
  return r;
});
$p.e = (function() {
  return this.ix();
});
var $d_sc_ArrayOps$ArrayIterator$mcS$sp = new $TypeData().i($c_sc_ArrayOps$ArrayIterator$mcS$sp, "scala.collection.ArrayOps$ArrayIterator$mcS$sp", ({
  cz: 1,
  L: 1,
  l: 1,
  o: 1,
  b: 1,
  c: 1,
  a: 1
}));
/** @constructor */
function $c_sc_ArrayOps$ArrayIterator$mcV$sp(xs$mcV$sp) {
  this.ay = null;
  this.k = 0;
  this.ap = 0;
  this.fy = null;
  this.fy = xs$mcV$sp;
  $ct_sc_ArrayOps$ArrayIterator__O__(this, xs$mcV$sp);
}
$p = $c_sc_ArrayOps$ArrayIterator$mcV$sp.prototype = new $h_sc_ArrayOps$ArrayIterator();
$p.constructor = $c_sc_ArrayOps$ArrayIterator$mcV$sp;
/** @constructor */
function $h_sc_ArrayOps$ArrayIterator$mcV$sp() {
}
$h_sc_ArrayOps$ArrayIterator$mcV$sp.prototype = $p;
$p.iy = (function() {
  if ((this.k >= this.fy.a.length)) {
    $m_sc_Iterator$().Q.e();
  }
  this.k = ((1 + this.k) | 0);
});
$p.e = (function() {
  this.iy();
});
var $d_sc_ArrayOps$ArrayIterator$mcV$sp = new $TypeData().i($c_sc_ArrayOps$ArrayIterator$mcV$sp, "scala.collection.ArrayOps$ArrayIterator$mcV$sp", ({
  cA: 1,
  L: 1,
  l: 1,
  o: 1,
  b: 1,
  c: 1,
  a: 1
}));
/** @constructor */
function $c_sc_ArrayOps$ArrayIterator$mcZ$sp(xs$mcZ$sp) {
  this.ay = null;
  this.k = 0;
  this.ap = 0;
  this.eM = null;
  this.eM = xs$mcZ$sp;
  $ct_sc_ArrayOps$ArrayIterator__O__(this, xs$mcZ$sp);
}
$p = $c_sc_ArrayOps$ArrayIterator$mcZ$sp.prototype = new $h_sc_ArrayOps$ArrayIterator();
$p.constructor = $c_sc_ArrayOps$ArrayIterator$mcZ$sp;
/** @constructor */
function $h_sc_ArrayOps$ArrayIterator$mcZ$sp() {
}
$h_sc_ArrayOps$ArrayIterator$mcZ$sp.prototype = $p;
$p.iz = (function() {
  if ((this.k >= this.eM.a.length)) {
    $m_sc_Iterator$().Q.e();
  }
  var r = this.eM.a[this.k];
  this.k = ((1 + this.k) | 0);
  return r;
});
$p.e = (function() {
  return this.iz();
});
var $d_sc_ArrayOps$ArrayIterator$mcZ$sp = new $TypeData().i($c_sc_ArrayOps$ArrayIterator$mcZ$sp, "scala.collection.ArrayOps$ArrayIterator$mcZ$sp", ({
  cB: 1,
  L: 1,
  l: 1,
  o: 1,
  b: 1,
  c: 1,
  a: 1
}));
function $f_sc_View__toString__T($thiz) {
  return ($thiz.aS() + "(<not computed>)");
}
/** @constructor */
function $c_scm_CheckedIndexedSeqView$CheckedIterator(self, mutationCount) {
  this.eP = null;
  this.bb = 0;
  this.az = 0;
  this.fM = null;
  this.fL = 0;
  this.fM = mutationCount;
  $ct_sc_IndexedSeqView$IndexedSeqViewIterator__sc_IndexedSeqView__(this, self);
  this.fL = (mutationCount.f4() | 0);
}
$p = $c_scm_CheckedIndexedSeqView$CheckedIterator.prototype = new $h_sc_IndexedSeqView$IndexedSeqViewIterator();
$p.constructor = $c_scm_CheckedIndexedSeqView$CheckedIterator;
/** @constructor */
function $h_scm_CheckedIndexedSeqView$CheckedIterator() {
}
$h_scm_CheckedIndexedSeqView$CheckedIterator.prototype = $p;
$p.g = (function() {
  $m_scm_MutationTracker$().ho(this.fL, (this.fM.f4() | 0), "mutation occurred during iteration");
  return (this.az > 0);
});
var $d_scm_CheckedIndexedSeqView$CheckedIterator = new $TypeData().i($c_scm_CheckedIndexedSeqView$CheckedIterator, "scala.collection.mutable.CheckedIndexedSeqView$CheckedIterator", ({
  dl: 1,
  aK: 1,
  l: 1,
  o: 1,
  b: 1,
  c: 1,
  a: 1
}));
/** @constructor */
function $c_s_math_Ordering$Boolean$() {
}
$p = $c_s_math_Ordering$Boolean$.prototype = new $h_O();
$p.constructor = $c_s_math_Ordering$Boolean$;
/** @constructor */
function $h_s_math_Ordering$Boolean$() {
}
$h_s_math_Ordering$Boolean$.prototype = $p;
$p.S = (function(x, y) {
  var x$1 = (!(!x));
  return ((x$1 === (!(!y))) ? 0 : (x$1 ? 1 : (-1)));
});
var $d_s_math_Ordering$Boolean$ = new $TypeData().i($c_s_math_Ordering$Boolean$, "scala.math.Ordering$Boolean$", ({
  dA: 1,
  dB: 1,
  X: 1,
  C: 1,
  Y: 1,
  W: 1,
  a: 1
}));
var $n_s_math_Ordering$Boolean$;
function $m_s_math_Ordering$Boolean$() {
  if ((!$n_s_math_Ordering$Boolean$)) {
    $n_s_math_Ordering$Boolean$ = new $c_s_math_Ordering$Boolean$();
  }
  return $n_s_math_Ordering$Boolean$;
}
/** @constructor */
function $c_s_math_Ordering$Byte$() {
}
$p = $c_s_math_Ordering$Byte$.prototype = new $h_O();
$p.constructor = $c_s_math_Ordering$Byte$;
/** @constructor */
function $h_s_math_Ordering$Byte$() {
}
$h_s_math_Ordering$Byte$.prototype = $p;
$p.S = (function(x, y) {
  return (((x | 0) - (y | 0)) | 0);
});
var $d_s_math_Ordering$Byte$ = new $TypeData().i($c_s_math_Ordering$Byte$, "scala.math.Ordering$Byte$", ({
  dC: 1,
  dD: 1,
  X: 1,
  C: 1,
  Y: 1,
  W: 1,
  a: 1
}));
var $n_s_math_Ordering$Byte$;
function $m_s_math_Ordering$Byte$() {
  if ((!$n_s_math_Ordering$Byte$)) {
    $n_s_math_Ordering$Byte$ = new $c_s_math_Ordering$Byte$();
  }
  return $n_s_math_Ordering$Byte$;
}
/** @constructor */
function $c_s_math_Ordering$Char$() {
}
$p = $c_s_math_Ordering$Char$.prototype = new $h_O();
$p.constructor = $c_s_math_Ordering$Char$;
/** @constructor */
function $h_s_math_Ordering$Char$() {
}
$h_s_math_Ordering$Char$.prototype = $p;
$p.S = (function(x, y) {
  return (($uC(x) - $uC(y)) | 0);
});
var $d_s_math_Ordering$Char$ = new $TypeData().i($c_s_math_Ordering$Char$, "scala.math.Ordering$Char$", ({
  dF: 1,
  dG: 1,
  X: 1,
  C: 1,
  Y: 1,
  W: 1,
  a: 1
}));
var $n_s_math_Ordering$Char$;
function $m_s_math_Ordering$Char$() {
  if ((!$n_s_math_Ordering$Char$)) {
    $n_s_math_Ordering$Char$ = new $c_s_math_Ordering$Char$();
  }
  return $n_s_math_Ordering$Char$;
}
/** @constructor */
function $c_s_math_Ordering$Long$() {
}
$p = $c_s_math_Ordering$Long$.prototype = new $h_O();
$p.constructor = $c_s_math_Ordering$Long$;
/** @constructor */
function $h_s_math_Ordering$Long$() {
}
$h_s_math_Ordering$Long$.prototype = $p;
$p.S = (function(x, y) {
  var t = $uJ(x);
  var lo = t.c;
  var hi = t.d;
  var t$1 = $uJ(y);
  return $m_RTLong$().dt(lo, hi, t$1.c, t$1.d);
});
var $d_s_math_Ordering$Long$ = new $TypeData().i($c_s_math_Ordering$Long$, "scala.math.Ordering$Long$", ({
  dI: 1,
  dJ: 1,
  X: 1,
  C: 1,
  Y: 1,
  W: 1,
  a: 1
}));
var $n_s_math_Ordering$Long$;
function $m_s_math_Ordering$Long$() {
  if ((!$n_s_math_Ordering$Long$)) {
    $n_s_math_Ordering$Long$ = new $c_s_math_Ordering$Long$();
  }
  return $n_s_math_Ordering$Long$;
}
/** @constructor */
function $c_s_math_Ordering$Short$() {
}
$p = $c_s_math_Ordering$Short$.prototype = new $h_O();
$p.constructor = $c_s_math_Ordering$Short$;
/** @constructor */
function $h_s_math_Ordering$Short$() {
}
$h_s_math_Ordering$Short$.prototype = $p;
$p.S = (function(x, y) {
  return (((x | 0) - (y | 0)) | 0);
});
var $d_s_math_Ordering$Short$ = new $TypeData().i($c_s_math_Ordering$Short$, "scala.math.Ordering$Short$", ({
  dK: 1,
  dL: 1,
  X: 1,
  C: 1,
  Y: 1,
  W: 1,
  a: 1
}));
var $n_s_math_Ordering$Short$;
function $m_s_math_Ordering$Short$() {
  if ((!$n_s_math_Ordering$Short$)) {
    $n_s_math_Ordering$Short$ = new $c_s_math_Ordering$Short$();
  }
  return $n_s_math_Ordering$Short$;
}
/** @constructor */
function $c_s_reflect_AnyValManifest() {
  this.K = null;
}
$p = $c_s_reflect_AnyValManifest.prototype = new $h_O();
$p.constructor = $c_s_reflect_AnyValManifest;
/** @constructor */
function $h_s_reflect_AnyValManifest() {
}
$h_s_reflect_AnyValManifest.prototype = $p;
$p.A = (function() {
  return this.K;
});
$p.p = (function(that) {
  return (this === that);
});
$p.x = (function() {
  return $systemIdentityHashCode(this);
});
/** @constructor */
function $c_s_reflect_ManifestFactory$ClassTypeManifest() {
}
$p = $c_s_reflect_ManifestFactory$ClassTypeManifest.prototype = new $h_O();
$p.constructor = $c_s_reflect_ManifestFactory$ClassTypeManifest;
/** @constructor */
function $h_s_reflect_ManifestFactory$ClassTypeManifest() {
}
$h_s_reflect_ManifestFactory$ClassTypeManifest.prototype = $p;
class $c_sjs_js_JavaScriptException extends $c_jl_RuntimeException {
  constructor(exception) {
    super();
    this.bH = null;
    this.bH = exception;
    $ct_jl_Throwable__T__jl_Throwable__Z__Z__(this, null, null, true, true);
  }
  e9() {
    return $dp_toString__T(this.bH);
  }
  af() {
    return "JavaScriptException";
  }
  ad() {
    return 1;
  }
  ae(x$1) {
    return ((x$1 === 0) ? this.bH : $m_sr_Statics$().eb(x$1));
  }
  av() {
    return new $c_sr_ScalaRunTime$$anon$1(this);
  }
  x() {
    return $m_s_util_hashing_MurmurHash3$().cy(this, (-889275714), false);
  }
  p(x$1) {
    return ((this === x$1) || ((x$1 instanceof $c_sjs_js_JavaScriptException) && $m_sr_BoxesRunTime$().al(this.bH, x$1.bH)));
  }
}
function $isArrayOf_sjs_js_JavaScriptException(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.bd)));
}
var $d_sjs_js_JavaScriptException = new $TypeData().i($c_sjs_js_JavaScriptException, "scala.scalajs.js.JavaScriptException", ({
  bd: 1,
  E: 1,
  D: 1,
  A: 1,
  a: 1,
  F: 1,
  d: 1
}));
function $p_sc_StrictOptimizedLinearSeqOps__loop$2__I__sc_LinearSeq__sc_LinearSeq($thiz, n, s) {
  while (true) {
    if (((n <= 0) || s.P())) {
      return s;
    } else {
      var temp$n = (((-1) + n) | 0);
      var temp$s = s.b5();
      n = temp$n;
      s = temp$s;
    }
  }
}
function $f_s_math_Numeric$IntIsIntegral__plus__I__I__I($thiz, x, y) {
  return ((x + y) | 0);
}
/** @constructor */
function $c_s_math_Ordering$Int$() {
}
$p = $c_s_math_Ordering$Int$.prototype = new $h_O();
$p.constructor = $c_s_math_Ordering$Int$;
/** @constructor */
function $h_s_math_Ordering$Int$() {
}
$h_s_math_Ordering$Int$.prototype = $p;
$p.S = (function(x, y) {
  var x$1 = (x | 0);
  var y$1 = (y | 0);
  return ((x$1 === y$1) ? 0 : ((x$1 < y$1) ? (-1) : 1));
});
var $d_s_math_Ordering$Int$ = new $TypeData().i($c_s_math_Ordering$Int$, "scala.math.Ordering$Int$", ({
  dH: 1,
  b9: 1,
  X: 1,
  C: 1,
  Y: 1,
  W: 1,
  a: 1,
  dE: 1
}));
var $n_s_math_Ordering$Int$;
function $m_s_math_Ordering$Int$() {
  if ((!$n_s_math_Ordering$Int$)) {
    $n_s_math_Ordering$Int$ = new $c_s_math_Ordering$Int$();
  }
  return $n_s_math_Ordering$Int$;
}
/** @constructor */
function $c_s_reflect_ManifestFactory$BooleanManifest() {
  this.K = null;
}
$p = $c_s_reflect_ManifestFactory$BooleanManifest.prototype = new $h_s_reflect_AnyValManifest();
$p.constructor = $c_s_reflect_ManifestFactory$BooleanManifest;
/** @constructor */
function $h_s_reflect_ManifestFactory$BooleanManifest() {
}
$h_s_reflect_ManifestFactory$BooleanManifest.prototype = $p;
$p.a8 = (function() {
  return $d_Z.l();
});
$p.ab = (function(len) {
  return new $ac_Z(len);
});
/** @constructor */
function $c_s_reflect_ManifestFactory$ByteManifest() {
  this.K = null;
}
$p = $c_s_reflect_ManifestFactory$ByteManifest.prototype = new $h_s_reflect_AnyValManifest();
$p.constructor = $c_s_reflect_ManifestFactory$ByteManifest;
/** @constructor */
function $h_s_reflect_ManifestFactory$ByteManifest() {
}
$h_s_reflect_ManifestFactory$ByteManifest.prototype = $p;
$p.a8 = (function() {
  return $d_B.l();
});
$p.ab = (function(len) {
  return new $ac_B(len);
});
/** @constructor */
function $c_s_reflect_ManifestFactory$CharManifest() {
  this.K = null;
}
$p = $c_s_reflect_ManifestFactory$CharManifest.prototype = new $h_s_reflect_AnyValManifest();
$p.constructor = $c_s_reflect_ManifestFactory$CharManifest;
/** @constructor */
function $h_s_reflect_ManifestFactory$CharManifest() {
}
$h_s_reflect_ManifestFactory$CharManifest.prototype = $p;
$p.a8 = (function() {
  return $d_C.l();
});
$p.ab = (function(len) {
  return new $ac_C(len);
});
/** @constructor */
function $c_s_reflect_ManifestFactory$DoubleManifest() {
  this.K = null;
}
$p = $c_s_reflect_ManifestFactory$DoubleManifest.prototype = new $h_s_reflect_AnyValManifest();
$p.constructor = $c_s_reflect_ManifestFactory$DoubleManifest;
/** @constructor */
function $h_s_reflect_ManifestFactory$DoubleManifest() {
}
$h_s_reflect_ManifestFactory$DoubleManifest.prototype = $p;
$p.a8 = (function() {
  return $d_D.l();
});
$p.ab = (function(len) {
  return new $ac_D(len);
});
/** @constructor */
function $c_s_reflect_ManifestFactory$FloatManifest() {
  this.K = null;
}
$p = $c_s_reflect_ManifestFactory$FloatManifest.prototype = new $h_s_reflect_AnyValManifest();
$p.constructor = $c_s_reflect_ManifestFactory$FloatManifest;
/** @constructor */
function $h_s_reflect_ManifestFactory$FloatManifest() {
}
$h_s_reflect_ManifestFactory$FloatManifest.prototype = $p;
$p.a8 = (function() {
  return $d_F.l();
});
$p.ab = (function(len) {
  return new $ac_F(len);
});
/** @constructor */
function $c_s_reflect_ManifestFactory$IntManifest() {
  this.K = null;
}
$p = $c_s_reflect_ManifestFactory$IntManifest.prototype = new $h_s_reflect_AnyValManifest();
$p.constructor = $c_s_reflect_ManifestFactory$IntManifest;
/** @constructor */
function $h_s_reflect_ManifestFactory$IntManifest() {
}
$h_s_reflect_ManifestFactory$IntManifest.prototype = $p;
$p.a8 = (function() {
  return $d_I.l();
});
$p.ab = (function(len) {
  return new $ac_I(len);
});
/** @constructor */
function $c_s_reflect_ManifestFactory$LongManifest() {
  this.K = null;
}
$p = $c_s_reflect_ManifestFactory$LongManifest.prototype = new $h_s_reflect_AnyValManifest();
$p.constructor = $c_s_reflect_ManifestFactory$LongManifest;
/** @constructor */
function $h_s_reflect_ManifestFactory$LongManifest() {
}
$h_s_reflect_ManifestFactory$LongManifest.prototype = $p;
$p.a8 = (function() {
  return $d_J.l();
});
$p.ab = (function(len) {
  return new $ac_J(len);
});
/** @constructor */
function $c_s_reflect_ManifestFactory$PhantomManifest() {
  this.bj = null;
}
$p = $c_s_reflect_ManifestFactory$PhantomManifest.prototype = new $h_s_reflect_ManifestFactory$ClassTypeManifest();
$p.constructor = $c_s_reflect_ManifestFactory$PhantomManifest;
/** @constructor */
function $h_s_reflect_ManifestFactory$PhantomManifest() {
}
$h_s_reflect_ManifestFactory$PhantomManifest.prototype = $p;
$p.A = (function() {
  return this.bj;
});
$p.p = (function(that) {
  return (this === that);
});
$p.x = (function() {
  return $systemIdentityHashCode(this);
});
/** @constructor */
function $c_s_reflect_ManifestFactory$ShortManifest() {
  this.K = null;
}
$p = $c_s_reflect_ManifestFactory$ShortManifest.prototype = new $h_s_reflect_AnyValManifest();
$p.constructor = $c_s_reflect_ManifestFactory$ShortManifest;
/** @constructor */
function $h_s_reflect_ManifestFactory$ShortManifest() {
}
$h_s_reflect_ManifestFactory$ShortManifest.prototype = $p;
$p.a8 = (function() {
  return $d_S.l();
});
$p.ab = (function(len) {
  return new $ac_S(len);
});
/** @constructor */
function $c_s_reflect_ManifestFactory$UnitManifest() {
  this.K = null;
}
$p = $c_s_reflect_ManifestFactory$UnitManifest.prototype = new $h_s_reflect_AnyValManifest();
$p.constructor = $c_s_reflect_ManifestFactory$UnitManifest;
/** @constructor */
function $h_s_reflect_ManifestFactory$UnitManifest() {
}
$h_s_reflect_ManifestFactory$UnitManifest.prototype = $p;
$p.a8 = (function() {
  return $d_V.l();
});
$p.ab = (function(len) {
  return new ($d_jl_Void.r().C)(len);
});
/** @constructor */
function $c_sc_AbstractView() {
}
$p = $c_sc_AbstractView.prototype = new $h_sc_AbstractIterable();
$p.constructor = $c_sc_AbstractView;
/** @constructor */
function $h_sc_AbstractView() {
}
$h_sc_AbstractView.prototype = $p;
$p.A = (function() {
  return $f_sc_View__toString__T(this);
});
function $f_sc_Set__equals__O__Z($thiz, that) {
  if (($thiz === that)) {
    return true;
  } else if ($is_sc_Set(that)) {
    if (($thiz.gE() === that.gE())) {
      try {
        return $thiz.j1(that);
      } catch (e) {
        if (false) {
          return false;
        } else {
          throw e;
        }
      }
    } else {
      return false;
    }
  } else {
    return false;
  }
}
function $is_sc_Set(obj) {
  return (!(!((obj && obj.$classData) && obj.$classData.n.ai)));
}
function $isArrayOf_sc_Set(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.ai)));
}
/** @constructor */
function $c_s_reflect_ManifestFactory$AnyManifest$() {
  this.bj = null;
  this.bj = "Any";
}
$p = $c_s_reflect_ManifestFactory$AnyManifest$.prototype = new $h_s_reflect_ManifestFactory$PhantomManifest();
$p.constructor = $c_s_reflect_ManifestFactory$AnyManifest$;
/** @constructor */
function $h_s_reflect_ManifestFactory$AnyManifest$() {
}
$h_s_reflect_ManifestFactory$AnyManifest$.prototype = $p;
$p.a8 = (function() {
  return $d_O.l();
});
$p.ab = (function(len) {
  return new $ac_O(len);
});
var $d_s_reflect_ManifestFactory$AnyManifest$ = new $TypeData().i($c_s_reflect_ManifestFactory$AnyManifest$, "scala.reflect.ManifestFactory$AnyManifest$", ({
  dP: 1,
  af: 1,
  ae: 1,
  I: 1,
  B: 1,
  G: 1,
  H: 1,
  a: 1,
  d: 1
}));
var $n_s_reflect_ManifestFactory$AnyManifest$;
function $m_s_reflect_ManifestFactory$AnyManifest$() {
  if ((!$n_s_reflect_ManifestFactory$AnyManifest$)) {
    $n_s_reflect_ManifestFactory$AnyManifest$ = new $c_s_reflect_ManifestFactory$AnyManifest$();
  }
  return $n_s_reflect_ManifestFactory$AnyManifest$;
}
/** @constructor */
function $c_s_reflect_ManifestFactory$BooleanManifest$() {
  this.K = null;
  this.K = "Boolean";
}
$p = $c_s_reflect_ManifestFactory$BooleanManifest$.prototype = new $h_s_reflect_ManifestFactory$BooleanManifest();
$p.constructor = $c_s_reflect_ManifestFactory$BooleanManifest$;
/** @constructor */
function $h_s_reflect_ManifestFactory$BooleanManifest$() {
}
$h_s_reflect_ManifestFactory$BooleanManifest$.prototype = $p;
var $d_s_reflect_ManifestFactory$BooleanManifest$ = new $TypeData().i($c_s_reflect_ManifestFactory$BooleanManifest$, "scala.reflect.ManifestFactory$BooleanManifest$", ({
  dR: 1,
  dQ: 1,
  Q: 1,
  I: 1,
  B: 1,
  G: 1,
  H: 1,
  a: 1,
  d: 1
}));
var $n_s_reflect_ManifestFactory$BooleanManifest$;
function $m_s_reflect_ManifestFactory$BooleanManifest$() {
  if ((!$n_s_reflect_ManifestFactory$BooleanManifest$)) {
    $n_s_reflect_ManifestFactory$BooleanManifest$ = new $c_s_reflect_ManifestFactory$BooleanManifest$();
  }
  return $n_s_reflect_ManifestFactory$BooleanManifest$;
}
/** @constructor */
function $c_s_reflect_ManifestFactory$ByteManifest$() {
  this.K = null;
  this.K = "Byte";
}
$p = $c_s_reflect_ManifestFactory$ByteManifest$.prototype = new $h_s_reflect_ManifestFactory$ByteManifest();
$p.constructor = $c_s_reflect_ManifestFactory$ByteManifest$;
/** @constructor */
function $h_s_reflect_ManifestFactory$ByteManifest$() {
}
$h_s_reflect_ManifestFactory$ByteManifest$.prototype = $p;
var $d_s_reflect_ManifestFactory$ByteManifest$ = new $TypeData().i($c_s_reflect_ManifestFactory$ByteManifest$, "scala.reflect.ManifestFactory$ByteManifest$", ({
  dT: 1,
  dS: 1,
  Q: 1,
  I: 1,
  B: 1,
  G: 1,
  H: 1,
  a: 1,
  d: 1
}));
var $n_s_reflect_ManifestFactory$ByteManifest$;
function $m_s_reflect_ManifestFactory$ByteManifest$() {
  if ((!$n_s_reflect_ManifestFactory$ByteManifest$)) {
    $n_s_reflect_ManifestFactory$ByteManifest$ = new $c_s_reflect_ManifestFactory$ByteManifest$();
  }
  return $n_s_reflect_ManifestFactory$ByteManifest$;
}
/** @constructor */
function $c_s_reflect_ManifestFactory$CharManifest$() {
  this.K = null;
  this.K = "Char";
}
$p = $c_s_reflect_ManifestFactory$CharManifest$.prototype = new $h_s_reflect_ManifestFactory$CharManifest();
$p.constructor = $c_s_reflect_ManifestFactory$CharManifest$;
/** @constructor */
function $h_s_reflect_ManifestFactory$CharManifest$() {
}
$h_s_reflect_ManifestFactory$CharManifest$.prototype = $p;
var $d_s_reflect_ManifestFactory$CharManifest$ = new $TypeData().i($c_s_reflect_ManifestFactory$CharManifest$, "scala.reflect.ManifestFactory$CharManifest$", ({
  dV: 1,
  dU: 1,
  Q: 1,
  I: 1,
  B: 1,
  G: 1,
  H: 1,
  a: 1,
  d: 1
}));
var $n_s_reflect_ManifestFactory$CharManifest$;
function $m_s_reflect_ManifestFactory$CharManifest$() {
  if ((!$n_s_reflect_ManifestFactory$CharManifest$)) {
    $n_s_reflect_ManifestFactory$CharManifest$ = new $c_s_reflect_ManifestFactory$CharManifest$();
  }
  return $n_s_reflect_ManifestFactory$CharManifest$;
}
/** @constructor */
function $c_s_reflect_ManifestFactory$DoubleManifest$() {
  this.K = null;
  this.K = "Double";
}
$p = $c_s_reflect_ManifestFactory$DoubleManifest$.prototype = new $h_s_reflect_ManifestFactory$DoubleManifest();
$p.constructor = $c_s_reflect_ManifestFactory$DoubleManifest$;
/** @constructor */
function $h_s_reflect_ManifestFactory$DoubleManifest$() {
}
$h_s_reflect_ManifestFactory$DoubleManifest$.prototype = $p;
var $d_s_reflect_ManifestFactory$DoubleManifest$ = new $TypeData().i($c_s_reflect_ManifestFactory$DoubleManifest$, "scala.reflect.ManifestFactory$DoubleManifest$", ({
  dX: 1,
  dW: 1,
  Q: 1,
  I: 1,
  B: 1,
  G: 1,
  H: 1,
  a: 1,
  d: 1
}));
var $n_s_reflect_ManifestFactory$DoubleManifest$;
function $m_s_reflect_ManifestFactory$DoubleManifest$() {
  if ((!$n_s_reflect_ManifestFactory$DoubleManifest$)) {
    $n_s_reflect_ManifestFactory$DoubleManifest$ = new $c_s_reflect_ManifestFactory$DoubleManifest$();
  }
  return $n_s_reflect_ManifestFactory$DoubleManifest$;
}
/** @constructor */
function $c_s_reflect_ManifestFactory$FloatManifest$() {
  this.K = null;
  this.K = "Float";
}
$p = $c_s_reflect_ManifestFactory$FloatManifest$.prototype = new $h_s_reflect_ManifestFactory$FloatManifest();
$p.constructor = $c_s_reflect_ManifestFactory$FloatManifest$;
/** @constructor */
function $h_s_reflect_ManifestFactory$FloatManifest$() {
}
$h_s_reflect_ManifestFactory$FloatManifest$.prototype = $p;
var $d_s_reflect_ManifestFactory$FloatManifest$ = new $TypeData().i($c_s_reflect_ManifestFactory$FloatManifest$, "scala.reflect.ManifestFactory$FloatManifest$", ({
  dZ: 1,
  dY: 1,
  Q: 1,
  I: 1,
  B: 1,
  G: 1,
  H: 1,
  a: 1,
  d: 1
}));
var $n_s_reflect_ManifestFactory$FloatManifest$;
function $m_s_reflect_ManifestFactory$FloatManifest$() {
  if ((!$n_s_reflect_ManifestFactory$FloatManifest$)) {
    $n_s_reflect_ManifestFactory$FloatManifest$ = new $c_s_reflect_ManifestFactory$FloatManifest$();
  }
  return $n_s_reflect_ManifestFactory$FloatManifest$;
}
/** @constructor */
function $c_s_reflect_ManifestFactory$IntManifest$() {
  this.K = null;
  this.K = "Int";
}
$p = $c_s_reflect_ManifestFactory$IntManifest$.prototype = new $h_s_reflect_ManifestFactory$IntManifest();
$p.constructor = $c_s_reflect_ManifestFactory$IntManifest$;
/** @constructor */
function $h_s_reflect_ManifestFactory$IntManifest$() {
}
$h_s_reflect_ManifestFactory$IntManifest$.prototype = $p;
var $d_s_reflect_ManifestFactory$IntManifest$ = new $TypeData().i($c_s_reflect_ManifestFactory$IntManifest$, "scala.reflect.ManifestFactory$IntManifest$", ({
  e1: 1,
  e0: 1,
  Q: 1,
  I: 1,
  B: 1,
  G: 1,
  H: 1,
  a: 1,
  d: 1
}));
var $n_s_reflect_ManifestFactory$IntManifest$;
function $m_s_reflect_ManifestFactory$IntManifest$() {
  if ((!$n_s_reflect_ManifestFactory$IntManifest$)) {
    $n_s_reflect_ManifestFactory$IntManifest$ = new $c_s_reflect_ManifestFactory$IntManifest$();
  }
  return $n_s_reflect_ManifestFactory$IntManifest$;
}
/** @constructor */
function $c_s_reflect_ManifestFactory$LongManifest$() {
  this.K = null;
  this.K = "Long";
}
$p = $c_s_reflect_ManifestFactory$LongManifest$.prototype = new $h_s_reflect_ManifestFactory$LongManifest();
$p.constructor = $c_s_reflect_ManifestFactory$LongManifest$;
/** @constructor */
function $h_s_reflect_ManifestFactory$LongManifest$() {
}
$h_s_reflect_ManifestFactory$LongManifest$.prototype = $p;
var $d_s_reflect_ManifestFactory$LongManifest$ = new $TypeData().i($c_s_reflect_ManifestFactory$LongManifest$, "scala.reflect.ManifestFactory$LongManifest$", ({
  e3: 1,
  e2: 1,
  Q: 1,
  I: 1,
  B: 1,
  G: 1,
  H: 1,
  a: 1,
  d: 1
}));
var $n_s_reflect_ManifestFactory$LongManifest$;
function $m_s_reflect_ManifestFactory$LongManifest$() {
  if ((!$n_s_reflect_ManifestFactory$LongManifest$)) {
    $n_s_reflect_ManifestFactory$LongManifest$ = new $c_s_reflect_ManifestFactory$LongManifest$();
  }
  return $n_s_reflect_ManifestFactory$LongManifest$;
}
/** @constructor */
function $c_s_reflect_ManifestFactory$NothingManifest$() {
  this.bj = null;
  this.bj = "Nothing";
}
$p = $c_s_reflect_ManifestFactory$NothingManifest$.prototype = new $h_s_reflect_ManifestFactory$PhantomManifest();
$p.constructor = $c_s_reflect_ManifestFactory$NothingManifest$;
/** @constructor */
function $h_s_reflect_ManifestFactory$NothingManifest$() {
}
$h_s_reflect_ManifestFactory$NothingManifest$.prototype = $p;
$p.a8 = (function() {
  return $d_sr_Nothing$.l();
});
$p.ab = (function(len) {
  return new $ac_O(len);
});
var $d_s_reflect_ManifestFactory$NothingManifest$ = new $TypeData().i($c_s_reflect_ManifestFactory$NothingManifest$, "scala.reflect.ManifestFactory$NothingManifest$", ({
  e4: 1,
  af: 1,
  ae: 1,
  I: 1,
  B: 1,
  G: 1,
  H: 1,
  a: 1,
  d: 1
}));
var $n_s_reflect_ManifestFactory$NothingManifest$;
function $m_s_reflect_ManifestFactory$NothingManifest$() {
  if ((!$n_s_reflect_ManifestFactory$NothingManifest$)) {
    $n_s_reflect_ManifestFactory$NothingManifest$ = new $c_s_reflect_ManifestFactory$NothingManifest$();
  }
  return $n_s_reflect_ManifestFactory$NothingManifest$;
}
/** @constructor */
function $c_s_reflect_ManifestFactory$NullManifest$() {
  this.bj = null;
  this.bj = "Null";
}
$p = $c_s_reflect_ManifestFactory$NullManifest$.prototype = new $h_s_reflect_ManifestFactory$PhantomManifest();
$p.constructor = $c_s_reflect_ManifestFactory$NullManifest$;
/** @constructor */
function $h_s_reflect_ManifestFactory$NullManifest$() {
}
$h_s_reflect_ManifestFactory$NullManifest$.prototype = $p;
$p.a8 = (function() {
  return $d_sr_Null$.l();
});
$p.ab = (function(len) {
  return new $ac_O(len);
});
var $d_s_reflect_ManifestFactory$NullManifest$ = new $TypeData().i($c_s_reflect_ManifestFactory$NullManifest$, "scala.reflect.ManifestFactory$NullManifest$", ({
  e5: 1,
  af: 1,
  ae: 1,
  I: 1,
  B: 1,
  G: 1,
  H: 1,
  a: 1,
  d: 1
}));
var $n_s_reflect_ManifestFactory$NullManifest$;
function $m_s_reflect_ManifestFactory$NullManifest$() {
  if ((!$n_s_reflect_ManifestFactory$NullManifest$)) {
    $n_s_reflect_ManifestFactory$NullManifest$ = new $c_s_reflect_ManifestFactory$NullManifest$();
  }
  return $n_s_reflect_ManifestFactory$NullManifest$;
}
/** @constructor */
function $c_s_reflect_ManifestFactory$ObjectManifest$() {
  this.bj = null;
  this.bj = "Object";
}
$p = $c_s_reflect_ManifestFactory$ObjectManifest$.prototype = new $h_s_reflect_ManifestFactory$PhantomManifest();
$p.constructor = $c_s_reflect_ManifestFactory$ObjectManifest$;
/** @constructor */
function $h_s_reflect_ManifestFactory$ObjectManifest$() {
}
$h_s_reflect_ManifestFactory$ObjectManifest$.prototype = $p;
$p.a8 = (function() {
  return $d_O.l();
});
$p.ab = (function(len) {
  return new $ac_O(len);
});
var $d_s_reflect_ManifestFactory$ObjectManifest$ = new $TypeData().i($c_s_reflect_ManifestFactory$ObjectManifest$, "scala.reflect.ManifestFactory$ObjectManifest$", ({
  e6: 1,
  af: 1,
  ae: 1,
  I: 1,
  B: 1,
  G: 1,
  H: 1,
  a: 1,
  d: 1
}));
var $n_s_reflect_ManifestFactory$ObjectManifest$;
function $m_s_reflect_ManifestFactory$ObjectManifest$() {
  if ((!$n_s_reflect_ManifestFactory$ObjectManifest$)) {
    $n_s_reflect_ManifestFactory$ObjectManifest$ = new $c_s_reflect_ManifestFactory$ObjectManifest$();
  }
  return $n_s_reflect_ManifestFactory$ObjectManifest$;
}
/** @constructor */
function $c_s_reflect_ManifestFactory$ShortManifest$() {
  this.K = null;
  this.K = "Short";
}
$p = $c_s_reflect_ManifestFactory$ShortManifest$.prototype = new $h_s_reflect_ManifestFactory$ShortManifest();
$p.constructor = $c_s_reflect_ManifestFactory$ShortManifest$;
/** @constructor */
function $h_s_reflect_ManifestFactory$ShortManifest$() {
}
$h_s_reflect_ManifestFactory$ShortManifest$.prototype = $p;
var $d_s_reflect_ManifestFactory$ShortManifest$ = new $TypeData().i($c_s_reflect_ManifestFactory$ShortManifest$, "scala.reflect.ManifestFactory$ShortManifest$", ({
  e8: 1,
  e7: 1,
  Q: 1,
  I: 1,
  B: 1,
  G: 1,
  H: 1,
  a: 1,
  d: 1
}));
var $n_s_reflect_ManifestFactory$ShortManifest$;
function $m_s_reflect_ManifestFactory$ShortManifest$() {
  if ((!$n_s_reflect_ManifestFactory$ShortManifest$)) {
    $n_s_reflect_ManifestFactory$ShortManifest$ = new $c_s_reflect_ManifestFactory$ShortManifest$();
  }
  return $n_s_reflect_ManifestFactory$ShortManifest$;
}
/** @constructor */
function $c_s_reflect_ManifestFactory$UnitManifest$() {
  this.K = null;
  this.K = "Unit";
}
$p = $c_s_reflect_ManifestFactory$UnitManifest$.prototype = new $h_s_reflect_ManifestFactory$UnitManifest();
$p.constructor = $c_s_reflect_ManifestFactory$UnitManifest$;
/** @constructor */
function $h_s_reflect_ManifestFactory$UnitManifest$() {
}
$h_s_reflect_ManifestFactory$UnitManifest$.prototype = $p;
var $d_s_reflect_ManifestFactory$UnitManifest$ = new $TypeData().i($c_s_reflect_ManifestFactory$UnitManifest$, "scala.reflect.ManifestFactory$UnitManifest$", ({
  ea: 1,
  e9: 1,
  Q: 1,
  I: 1,
  B: 1,
  G: 1,
  H: 1,
  a: 1,
  d: 1
}));
var $n_s_reflect_ManifestFactory$UnitManifest$;
function $m_s_reflect_ManifestFactory$UnitManifest$() {
  if ((!$n_s_reflect_ManifestFactory$UnitManifest$)) {
    $n_s_reflect_ManifestFactory$UnitManifest$ = new $c_s_reflect_ManifestFactory$UnitManifest$();
  }
  return $n_s_reflect_ManifestFactory$UnitManifest$;
}
/** @constructor */
function $c_Llex1dx_Mode$$anon$1(\u03b4name$3, _$ordinal$3) {
  this.ex = null;
  this.ex = \u03b4name$3;
}
$p = $c_Llex1dx_Mode$$anon$1.prototype = new $h_Llex1dx_Mode();
$p.constructor = $c_Llex1dx_Mode$$anon$1;
/** @constructor */
function $h_Llex1dx_Mode$$anon$1() {
}
$h_Llex1dx_Mode$$anon$1.prototype = $p;
$p.ad = (function() {
  return 0;
});
$p.ae = (function(n) {
  return $f_sr_EnumValue__productElement__I__O(this, n);
});
$p.af = (function() {
  return this.ex;
});
$p.A = (function() {
  return this.ex;
});
var $d_Llex1dx_Mode$$anon$1 = new $TypeData().i($c_Llex1dx_Mode$$anon$1, "lex1dx.Mode$$anon$1", ({
  c2: 1,
  c0: 1,
  d: 1,
  F: 1,
  a: 1,
  ba: 1,
  bc: 1,
  ac: 1,
  ao: 1,
  b7: 1
}));
/** @constructor */
function $c_Llex1dx_Solver$$anon$2(\u03b4name$4, _$ordinal$4) {
  this.eB = null;
  this.eB = \u03b4name$4;
}
$p = $c_Llex1dx_Solver$$anon$2.prototype = new $h_Llex1dx_Solver();
$p.constructor = $c_Llex1dx_Solver$$anon$2;
/** @constructor */
function $h_Llex1dx_Solver$$anon$2() {
}
$h_Llex1dx_Solver$$anon$2.prototype = $p;
$p.ad = (function() {
  return 0;
});
$p.ae = (function(n) {
  return $f_sr_EnumValue__productElement__I__O(this, n);
});
$p.af = (function() {
  return this.eB;
});
$p.A = (function() {
  return this.eB;
});
var $d_Llex1dx_Solver$$anon$2 = new $TypeData().i($c_Llex1dx_Solver$$anon$2, "lex1dx.Solver$$anon$2", ({
  c9: 1,
  c7: 1,
  d: 1,
  F: 1,
  a: 1,
  ba: 1,
  bc: 1,
  ac: 1,
  ao: 1,
  b7: 1
}));
function $f_sc_Seq__equals__O__Z($thiz, o) {
  if (($thiz === o)) {
    return true;
  } else {
    if ($is_sc_Seq(o)) {
      if (o.e5($thiz)) {
        return $thiz.du(o);
      }
    }
    return false;
  }
}
function $is_sc_Seq(obj) {
  return (!(!((obj && obj.$classData) && obj.$classData.n.j)));
}
function $isArrayOf_sc_Seq(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.j)));
}
/** @constructor */
function $c_s_math_Numeric$IntIsIntegral$() {
}
$p = $c_s_math_Numeric$IntIsIntegral$.prototype = new $h_O();
$p.constructor = $c_s_math_Numeric$IntIsIntegral$;
/** @constructor */
function $h_s_math_Numeric$IntIsIntegral$() {
}
$h_s_math_Numeric$IntIsIntegral$.prototype = $p;
$p.S = (function(x, y) {
  var x$1 = (x | 0);
  var y$1 = (y | 0);
  return ((x$1 === y$1) ? 0 : ((x$1 < y$1) ? (-1) : 1));
});
var $d_s_math_Numeric$IntIsIntegral$ = new $TypeData().i($c_s_math_Numeric$IntIsIntegral$, "scala.math.Numeric$IntIsIntegral$", ({
  dz: 1,
  dy: 1,
  dw: 1,
  dx: 1,
  X: 1,
  C: 1,
  Y: 1,
  W: 1,
  a: 1,
  b9: 1
}));
var $n_s_math_Numeric$IntIsIntegral$;
function $m_s_math_Numeric$IntIsIntegral$() {
  if ((!$n_s_math_Numeric$IntIsIntegral$)) {
    $n_s_math_Numeric$IntIsIntegral$ = new $c_s_math_Numeric$IntIsIntegral$();
  }
  return $n_s_math_Numeric$IntIsIntegral$;
}
/** @constructor */
function $c_sc_AbstractSet() {
}
$p = $c_sc_AbstractSet.prototype = new $h_sc_AbstractIterable();
$p.constructor = $c_sc_AbstractSet;
/** @constructor */
function $h_sc_AbstractSet() {
}
$h_sc_AbstractSet.prototype = $p;
$p.p = (function(that) {
  return $f_sc_Set__equals__O__Z(this, that);
});
$p.aT = (function() {
  return "Set";
});
$p.A = (function() {
  return $f_sc_Iterable__toString__T(this);
});
$p.j1 = (function(that) {
  return this.i5(that);
});
$p.z = (function(v1) {
  return this.ht(v1);
});
/** @constructor */
function $c_sc_AbstractSeq() {
}
$p = $c_sc_AbstractSeq.prototype = new $h_sc_AbstractIterable();
$p.constructor = $c_sc_AbstractSeq;
/** @constructor */
function $h_sc_AbstractSeq() {
}
$h_sc_AbstractSeq.prototype = $p;
$p.e5 = (function(that) {
  return true;
});
$p.p = (function(o) {
  return $f_sc_Seq__equals__O__Z(this, o);
});
$p.x = (function() {
  return $m_s_util_hashing_MurmurHash3$().gC(this);
});
$p.A = (function() {
  return $f_sc_Iterable__toString__T(this);
});
$p.P = (function() {
  return $f_sc_SeqOps__isEmpty__Z(this);
});
$p.du = (function(that) {
  return $f_sc_SeqOps__sameElements__sc_IterableOnce__Z(this, that);
});
/** @constructor */
function $c_sc_AbstractSeqView() {
}
$p = $c_sc_AbstractSeqView.prototype = new $h_sc_AbstractView();
$p.constructor = $c_sc_AbstractSeqView;
/** @constructor */
function $h_sc_AbstractSeqView() {
}
$h_sc_AbstractSeqView.prototype = $p;
$p.P = (function() {
  return $f_sc_SeqOps__isEmpty__Z(this);
});
function $is_sc_IndexedSeq(obj) {
  return (!(!((obj && obj.$classData) && obj.$classData.n.m)));
}
function $isArrayOf_sc_IndexedSeq(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.m)));
}
function $is_sc_LinearSeq(obj) {
  return (!(!((obj && obj.$classData) && obj.$classData.n.ah)));
}
function $isArrayOf_sc_LinearSeq(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.ah)));
}
function $ct_sc_SeqView$Id__sc_SeqOps__($thiz, underlying) {
  $thiz.cS = underlying;
  return $thiz;
}
/** @constructor */
function $c_sc_SeqView$Id() {
  this.cS = null;
}
$p = $c_sc_SeqView$Id.prototype = new $h_sc_AbstractSeqView();
$p.constructor = $c_sc_SeqView$Id;
/** @constructor */
function $h_sc_SeqView$Id() {
}
$h_sc_SeqView$Id.prototype = $p;
$p.l = (function(idx) {
  return this.cS.l(idx);
});
$p.h = (function() {
  return this.cS.h();
});
$p.P = (function() {
  return this.cS.P();
});
/** @constructor */
function $c_sc_AbstractIndexedSeqView() {
}
$p = $c_sc_AbstractIndexedSeqView.prototype = new $h_sc_AbstractSeqView();
$p.constructor = $c_sc_AbstractIndexedSeqView;
/** @constructor */
function $h_sc_AbstractIndexedSeqView() {
}
$h_sc_AbstractIndexedSeqView.prototype = $p;
$p.aT = (function() {
  return "IndexedSeqView";
});
$p.b4 = (function(len) {
  var x = this.h();
  return ((x === len) ? 0 : ((x < len) ? (-1) : 1));
});
$p.E = (function() {
  return this.h();
});
/** @constructor */
function $c_sc_IndexedSeqView$Id(underlying) {
  this.cS = null;
  $ct_sc_SeqView$Id__sc_SeqOps__(this, underlying);
}
$p = $c_sc_IndexedSeqView$Id.prototype = new $h_sc_SeqView$Id();
$p.constructor = $c_sc_IndexedSeqView$Id;
/** @constructor */
function $h_sc_IndexedSeqView$Id() {
}
$h_sc_IndexedSeqView$Id.prototype = $p;
$p.m = (function() {
  return $ct_sc_IndexedSeqView$IndexedSeqViewIterator__sc_IndexedSeqView__(new $c_sc_IndexedSeqView$IndexedSeqViewIterator(), this);
});
$p.aT = (function() {
  return "IndexedSeqView";
});
$p.b4 = (function(len) {
  var x = this.h();
  return ((x === len) ? 0 : ((x < len) ? (-1) : 1));
});
$p.E = (function() {
  return this.h();
});
var $d_sc_IndexedSeqView$Id = new $TypeData().i($c_sc_IndexedSeqView$Id, "scala.collection.IndexedSeqView$Id", ({
  cI: 1,
  cS: 1,
  aH: 1,
  aI: 1,
  g: 1,
  e: 1,
  b: 1,
  i: 1,
  c: 1,
  h: 1,
  aN: 1,
  a: 1,
  aM: 1,
  k: 1,
  aJ: 1,
  n: 1
}));
/** @constructor */
function $c_sci_AbstractSeq() {
}
$p = $c_sci_AbstractSeq.prototype = new $h_sc_AbstractSeq();
$p.constructor = $c_sci_AbstractSeq;
/** @constructor */
function $h_sci_AbstractSeq() {
}
$h_sci_AbstractSeq.prototype = $p;
/** @constructor */
function $c_scm_ArrayBufferView(underlying, mutationCount) {
  this.eX = null;
  this.fK = null;
  this.eX = underlying;
  this.fK = mutationCount;
}
$p = $c_scm_ArrayBufferView.prototype = new $h_sc_AbstractIndexedSeqView();
$p.constructor = $c_scm_ArrayBufferView;
/** @constructor */
function $h_scm_ArrayBufferView() {
}
$h_scm_ArrayBufferView.prototype = $p;
$p.l = (function(n) {
  return this.eX.l(n);
});
$p.h = (function() {
  return this.eX.i;
});
$p.aS = (function() {
  return "ArrayBufferView";
});
$p.m = (function() {
  return new $c_scm_CheckedIndexedSeqView$CheckedIterator(this, this.fK);
});
var $d_scm_ArrayBufferView = new $TypeData().i($c_scm_ArrayBufferView, "scala.collection.mutable.ArrayBufferView", ({
  dj: 1,
  cq: 1,
  aH: 1,
  aI: 1,
  g: 1,
  e: 1,
  b: 1,
  i: 1,
  c: 1,
  h: 1,
  aN: 1,
  a: 1,
  aM: 1,
  k: 1,
  aJ: 1,
  n: 1
}));
function $f_sci_IndexedSeq__canEqual__O__Z($thiz, that) {
  return ((!$is_sci_IndexedSeq(that)) || ($thiz.h() === that.h()));
}
function $f_sci_IndexedSeq__sameElements__sc_IterableOnce__Z($thiz, o) {
  if ($is_sci_IndexedSeq(o)) {
    if (($thiz === o)) {
      return true;
    } else {
      var length = $thiz.h();
      var equal = (length === o.h());
      if (equal) {
        var index = 0;
        var a = $thiz.e3();
        var b = o.e3();
        var preferredLength = ((a < b) ? a : b);
        var hi = (length >> 31);
        var hi$1 = (preferredLength >> 31);
        var lo = (preferredLength << 1);
        var hi$2 = (((preferredLength >>> 31) | 0) | (hi$1 << 1));
        if (((hi === hi$2) ? (((-2147483648) ^ length) > ((-2147483648) ^ lo)) : (hi > hi$2))) {
          var maxApplyCompare = preferredLength;
        } else {
          var maxApplyCompare = length;
        }
        while (((index < maxApplyCompare) && equal)) {
          equal = $m_sr_BoxesRunTime$().al($thiz.l(index), o.l(index));
          index = ((1 + index) | 0);
        }
        if (((index < length) && equal)) {
          var thisIt = $thiz.m().cd(index);
          var thatIt = o.m().cd(index);
          while ((equal && thisIt.g())) {
            equal = $m_sr_BoxesRunTime$().al(thisIt.e(), thatIt.e());
          }
        }
      }
      return equal;
    }
  } else {
    return $f_sc_SeqOps__sameElements__sc_IterableOnce__Z($thiz, o);
  }
}
function $is_sci_IndexedSeq(obj) {
  return (!(!((obj && obj.$classData) && obj.$classData.n.u)));
}
function $isArrayOf_sci_IndexedSeq(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.u)));
}
/** @constructor */
function $c_scm_AbstractSeq() {
}
$p = $c_scm_AbstractSeq.prototype = new $h_sc_AbstractSeq();
$p.constructor = $c_scm_AbstractSeq;
/** @constructor */
function $h_scm_AbstractSeq() {
}
$h_scm_AbstractSeq.prototype = $p;
function $f_scm_Buffer__dropRightInPlace__I__scm_Buffer($thiz, n) {
  var norm = $p_scm_Buffer__normalized__I__I($thiz, n);
  $thiz.gy((($thiz.h() - norm) | 0), norm);
  return $thiz;
}
function $p_scm_Buffer__normalized__I__I($thiz, n) {
  var x = ((n > 0) ? n : 0);
  var y = $thiz.h();
  return ((x < y) ? x : y);
}
function $isArrayOf_sci_HashSet(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.cY)));
}
/** @constructor */
function $c_scm_AbstractSet() {
}
$p = $c_scm_AbstractSet.prototype = new $h_sc_AbstractSet();
$p.constructor = $c_scm_AbstractSet;
/** @constructor */
function $h_scm_AbstractSet() {
}
$h_scm_AbstractSet.prototype = $p;
$p.eg = (function() {
  return this;
});
function $isArrayOf_sjsr_WrappedVarArgs(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.ev)));
}
/** @constructor */
function $c_scm_AbstractBuffer() {
}
$p = $c_scm_AbstractBuffer.prototype = new $h_scm_AbstractSeq();
$p.constructor = $c_scm_AbstractBuffer;
/** @constructor */
function $h_scm_AbstractBuffer() {
}
$h_scm_AbstractBuffer.prototype = $p;
$p.dj = (function(elems) {
  return $f_scm_Growable__addAll__sc_IterableOnce__scm_Growable(this, elems);
});
function $p_scm_HashSet__addElem__O__I__Z($thiz, elem, hash) {
  var idx = (hash & (((-1) + $thiz.a6.a.length) | 0));
  var x1 = $thiz.a6.a[idx];
  if ((x1 === null)) {
    $thiz.a6.a[idx] = new $c_scm_HashSet$Node(elem, hash, null);
  } else {
    var prev = null;
    var n = x1;
    while (((n !== null) && (n.bi <= hash))) {
      if (((n.bi === hash) && $m_sr_BoxesRunTime$().al(elem, n.cu))) {
        return false;
      }
      prev = n;
      n = n.a7;
    }
    if ((prev === null)) {
      $thiz.a6.a[idx] = new $c_scm_HashSet$Node(elem, hash, x1);
    } else {
      prev.a7 = new $c_scm_HashSet$Node(elem, hash, prev.a7);
    }
  }
  $thiz.bE = ((1 + $thiz.bE) | 0);
  return true;
}
function $p_scm_HashSet__growTable__I__V($thiz, newlen) {
  var oldlen = $thiz.a6.a.length;
  $thiz.eZ = $p_scm_HashSet__newThreshold__I__I($thiz, newlen);
  if (($thiz.bE === 0)) {
    $thiz.a6 = new ($d_scm_HashSet$Node.r().C)(newlen);
  } else {
    $thiz.a6 = $m_ju_Arrays$().I($thiz.a6, newlen);
    var preLow = new $c_scm_HashSet$Node(null, 0, null);
    var preHigh = new $c_scm_HashSet$Node(null, 0, null);
    while ((oldlen < newlen)) {
      var i = 0;
      while ((i < oldlen)) {
        var old = $thiz.a6.a[i];
        if ((old !== null)) {
          preLow.a7 = null;
          preHigh.a7 = null;
          var lastLow = preLow;
          var lastHigh = preHigh;
          var n = old;
          while ((n !== null)) {
            var next = n.a7;
            if (((n.bi & oldlen) === 0)) {
              lastLow.a7 = n;
              lastLow = n;
            } else {
              lastHigh.a7 = n;
              lastHigh = n;
            }
            n = next;
          }
          lastLow.a7 = null;
          if ((old !== preLow.a7)) {
            $thiz.a6.a[i] = preLow.a7;
          }
          if ((preHigh.a7 !== null)) {
            $thiz.a6.a[((i + oldlen) | 0)] = preHigh.a7;
            lastHigh.a7 = null;
          }
        }
        i = ((1 + i) | 0);
      }
      oldlen = (oldlen << 1);
    }
  }
}
function $p_scm_HashSet__tableSizeFor__I__I($thiz, capacity) {
  var x = (((-1) + capacity) | 0);
  var i = ((x > 4) ? x : 4);
  var x$1 = ((((-2147483648) >> (Math.clz32(i) | 0)) & i) << 1);
  return ((x$1 < 1073741824) ? x$1 : 1073741824);
}
function $p_scm_HashSet__newThreshold__I__I($thiz, size) {
  return $doubleToInt((size * $thiz.eY));
}
function $ct_scm_HashSet__I__D__($thiz, initialCapacity, loadFactor) {
  $thiz.eY = loadFactor;
  $thiz.a6 = new ($d_scm_HashSet$Node.r().C)($p_scm_HashSet__tableSizeFor__I__I($thiz, initialCapacity));
  $thiz.eZ = $p_scm_HashSet__newThreshold__I__I($thiz, $thiz.a6.a.length);
  $thiz.bE = 0;
  return $thiz;
}
function $ct_scm_HashSet__($thiz) {
  $ct_scm_HashSet__I__D__($thiz, 16, 0.75);
  return $thiz;
}
/** @constructor */
function $c_scm_HashSet() {
  this.eY = 0.0;
  this.a6 = null;
  this.eZ = 0;
  this.bE = 0;
}
$p = $c_scm_HashSet.prototype = new $h_scm_AbstractSet();
$p.constructor = $c_scm_HashSet;
/** @constructor */
function $h_scm_HashSet() {
}
$h_scm_HashSet.prototype = $p;
$p.gE = (function() {
  return this.bE;
});
$p.eh = (function(originalHash) {
  return (originalHash ^ ((originalHash >>> 16) | 0));
});
$p.ht = (function(elem) {
  var hash = this.eh($m_sr_Statics$().H(elem));
  var x1 = this.a6.a[(hash & (((-1) + this.a6.a.length) | 0))];
  return (((x1 === null) ? null : x1.i4(elem, hash)) !== null);
});
$p.ei = (function(size) {
  var target = $p_scm_HashSet__tableSizeFor__I__I(this, $doubleToInt((((1 + size) | 0) / this.eY)));
  if ((target > this.a6.a.length)) {
    $p_scm_HashSet__growTable__I__V(this, target);
  }
});
$p.f1 = (function(elem) {
  if ((((1 + this.bE) | 0) >= this.eZ)) {
    $p_scm_HashSet__growTable__I__V(this, (this.a6.a.length << 1));
  }
  return $p_scm_HashSet__addElem__O__I__Z(this, elem, this.eh($m_sr_Statics$().H(elem)));
});
$p.ha = (function(xs) {
  $f_scm_Builder__sizeHint__sc_IterableOnce__I__V(this, xs, 0);
  if (false) {
    var f = new $c_sr_AbstractFunction2_$$Lambda$286cbfc6187197affcadc8465aaec93d6b7d20dc(((k$2$2, h$2$2) => {
      $p_scm_HashSet__addElem__O__I__Z(this, k$2$2, this.eh((h$2$2 | 0)));
    }));
    xs.j7.jv(f);
    return this;
  } else if ((xs instanceof $c_scm_HashSet)) {
    var iter = new $c_scm_HashSet$$anon$2(xs);
    while (iter.g()) {
      var next = iter.e();
      $p_scm_HashSet__addElem__O__I__Z(this, next.cu, next.bi);
    }
    return this;
  } else if (false) {
    var iter$2 = xs.js();
    while (iter$2.g()) {
      var next$2 = iter$2.e();
      $p_scm_HashSet__addElem__O__I__Z(this, next$2.jB(), next$2.jz());
    }
    return this;
  } else {
    return $f_scm_Growable__addAll__sc_IterableOnce__scm_Growable(this, xs);
  }
});
$p.m = (function() {
  return new $c_scm_HashSet$$anon$1(this);
});
$p.E = (function() {
  return this.bE;
});
$p.P = (function() {
  return (this.bE === 0);
});
$p.aS = (function() {
  return "HashSet";
});
$p.x = (function() {
  var setIterator = new $c_scm_HashSet$$anon$1(this);
  var hashIterator = ((!setIterator.g()) ? setIterator : new $c_scm_HashSet$$anon$3(this));
  return $m_s_util_hashing_MurmurHash3$().gH(hashIterator, $m_s_util_hashing_MurmurHash3$().fV);
});
$p.dk = (function(elem) {
  this.f1(elem);
  return this;
});
$p.dj = (function(elems) {
  return this.ha(elems);
});
function $isArrayOf_scm_HashSet(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.b4)));
}
var $d_scm_HashSet = new $TypeData().i($c_scm_HashSet, "scala.collection.mutable.HashSet", ({
  b4: 1,
  dh: 1,
  cr: 1,
  g: 1,
  e: 1,
  b: 1,
  i: 1,
  c: 1,
  h: 1,
  ai: 1,
  cT: 1,
  f: 1,
  d: 1,
  dt: 1,
  a2: 1,
  du: 1,
  a1: 1,
  N: 1,
  ad: 1,
  a7: 1,
  a6: 1,
  an: 1,
  r: 1,
  a: 1
}));
function $p_sci_Range__gap__J($thiz) {
  var value = $thiz.bg;
  var hi = (value >> 31);
  var value$1 = $thiz.a5;
  var hi$1 = (value$1 >> 31);
  var lo = ((value - value$1) | 0);
  return new $c_RTLong(lo, ((((-2147483648) ^ lo) > ((-2147483648) ^ value)) ? (((-1) + ((hi - hi$1) | 0)) | 0) : ((hi - hi$1) | 0)));
}
function $p_sci_Range__isExact__Z($thiz) {
  var this$2 = $p_sci_Range__gap__J($thiz);
  var value = $thiz.a2;
  var hi = (value >> 31);
  var this$3 = $m_RTLong$();
  var lo = this$3.ff(this$2.c, this$2.d, value, hi);
  var hi$1 = this$3.C;
  return ((lo === 0) && (hi$1 === 0));
}
function $p_sci_Range__hasStub__Z($thiz) {
  return ($thiz.b3() || (!$p_sci_Range__isExact__Z($thiz)));
}
function $p_sci_Range__longLength__J($thiz) {
  var this$2 = $p_sci_Range__gap__J($thiz);
  var value = $thiz.a2;
  var hi = (value >> 31);
  var this$3 = $m_RTLong$();
  var lo = this$3.e8(this$2.c, this$2.d, value, hi);
  var hi$1 = this$3.C;
  var value$1 = ($p_sci_Range__hasStub__Z($thiz) ? 1 : 0);
  var hi$2 = (value$1 >> 31);
  var lo$1 = ((lo + value$1) | 0);
  return new $c_RTLong(lo$1, ((((-2147483648) ^ lo$1) < ((-2147483648) ^ lo)) ? ((1 + ((hi$1 + hi$2) | 0)) | 0) : ((hi$1 + hi$2) | 0)));
}
function $p_sci_Range__locationAfterN__I__I($thiz, n) {
  return (($thiz.a5 + Math.imul($thiz.a2, n)) | 0);
}
function $ct_sci_Range__I__I__I__($thiz, start, end, step) {
  $thiz.a5 = start;
  $thiz.bg = end;
  $thiz.a2 = step;
  $thiz.as = ((((start > end) && (step > 0)) || ((start < end) && (step < 0))) || ((start === end) && (!$thiz.b3())));
  if ((step === 0)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), "step cannot be 0.");
  }
  if ($thiz.as) {
    var $x_1 = 0;
  } else {
    var t = $p_sci_Range__longLength__J($thiz);
    var lo = t.c;
    var hi = t.d;
    var $x_1 = (((hi === 0) ? (((-2147483648) ^ lo) > (-1)) : (hi > 0)) ? (-1) : lo);
  }
  $thiz.b1 = $x_1;
  switch (step) {
    case 1: {
      var $x_2 = ($thiz.b3() ? end : (((-1) + end) | 0));
      break;
    }
    case (-1): {
      var $x_2 = ($thiz.b3() ? end : ((1 + end) | 0));
      break;
    }
    default: {
      var this$2 = $p_sci_Range__gap__J($thiz);
      var hi$1 = (step >> 31);
      var this$3 = $m_RTLong$();
      var lo$1 = this$3.ff(this$2.c, this$2.d, step, hi$1);
      var $x_2 = ((lo$1 !== 0) ? ((end - lo$1) | 0) : ($thiz.b3() ? end : ((end - step) | 0)));
    }
  }
  $thiz.bT = $x_2;
  return $thiz;
}
/** @constructor */
function $c_sci_Range() {
  this.a5 = 0;
  this.bg = 0;
  this.a2 = 0;
  this.as = false;
  this.b1 = 0;
  this.bT = 0;
}
$p = $c_sci_Range.prototype = new $h_sci_AbstractSeq();
$p.constructor = $c_sci_Range;
/** @constructor */
function $h_sci_Range() {
}
$h_sci_Range.prototype = $p;
$p.e5 = (function(that) {
  return $f_sci_IndexedSeq__canEqual__O__Z(this, that);
});
$p.aT = (function() {
  return "IndexedSeq";
});
$p.b4 = (function(len) {
  var x = this.h();
  return ((x === len) ? 0 : ((x < len) ? (-1) : 1));
});
$p.E = (function() {
  return this.h();
});
$p.m = (function() {
  return new $c_sci_RangeIterator(this.a5, this.a2, this.bT, this.as);
});
$p.P = (function() {
  return this.as;
});
$p.h = (function() {
  return ((this.b1 < 0) ? $m_sci_Range$().gA(this.a5, this.bg, this.a2, this.b3()) : this.b1);
});
$p.gs = (function() {
  if (this.as) {
    var $x_1 = $m_sci_Range$().iJ("last");
    throw (($x_1 instanceof $c_sjs_js_JavaScriptException) ? $x_1.bH : $x_1);
  } else {
    return this.bT;
  }
});
$p.hu = (function(start, end, step, isInclusive) {
  return (isInclusive ? new $c_sci_Range$Inclusive(start, end, step) : new $c_sci_Range$Exclusive(start, end, step));
});
$p.iK = (function() {
  if ((this.b1 < 0)) {
    $m_sci_Range$().gA(this.a5, this.bg, this.a2, this.b3());
  }
});
$p.dq = (function(f) {
  if ((!this.as)) {
    var i = this.a5;
    while (true) {
      f.z(i);
      if ((i === this.bT)) {
        return (void 0);
      }
      i = ((i + this.a2) | 0);
    }
  }
});
$p.du = (function(that) {
  if ((that instanceof $c_sci_Range)) {
    var x1$2 = this.h();
    switch (x1$2) {
      case 0: {
        return that.as;
        break;
      }
      case 1: {
        return ((that.h() === 1) && (this.a5 === that.a5));
        break;
      }
      default: {
        return ((that.h() === x1$2) && ((this.a5 === that.a5) && (this.a2 === that.a2)));
      }
    }
  } else {
    return $f_sci_IndexedSeq__sameElements__sc_IterableOnce__Z(this, that);
  }
});
$p.hN = (function(n) {
  if (((n <= 0) || this.as)) {
    return this;
  } else if (((n >= this.b1) && (this.b1 >= 0))) {
    var value = this.bg;
    return new $c_sci_Range$Exclusive(value, value, this.a2);
  } else {
    return this.hu($p_sci_Range__locationAfterN__I__I(this, n), this.bg, this.a2, this.b3());
  }
});
$p.e3 = (function() {
  return 2147483647;
});
$p.p = (function(other) {
  if ((other instanceof $c_sci_Range)) {
    if (this.as) {
      return other.as;
    } else if (((!other.as) && (this.a5 === other.a5))) {
      var l0 = this.gs();
      return ((l0 === other.gs()) && ((this.a5 === l0) || (this.a2 === other.a2)));
    } else {
      return false;
    }
  } else {
    return $f_sc_Seq__equals__O__Z(this, other);
  }
});
$p.x = (function() {
  if ((this.h() >= 2)) {
    var this$1 = $m_s_util_hashing_MurmurHash3$();
    return this$1.gx(this.a5, this.a2, this.bT, this$1.a9);
  } else {
    return $m_s_util_hashing_MurmurHash3$().gC(this);
  }
});
$p.A = (function() {
  var preposition = (this.b3() ? "to" : "until");
  var stepped = ((this.a2 === 1) ? "" : (" by " + this.a2));
  return ((((((((this.as ? "empty " : ((!$p_sci_Range__isExact__Z(this)) ? "inexact " : "")) + "Range ") + this.a5) + " ") + preposition) + " ") + this.bg) + stepped);
});
$p.aS = (function() {
  return "Range";
});
$p.bI = (function(idx) {
  this.iK();
  if (((idx < 0) || (idx >= this.b1))) {
    throw $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), (((idx + " is out of bounds (min 0, max ") + (((-1) + this.b1) | 0)) + ")"));
  } else {
    return ((this.a5 + Math.imul(this.a2, idx)) | 0);
  }
});
$p.z = (function(v1) {
  return this.bI((v1 | 0));
});
$p.l = (function(i) {
  return this.bI(i);
});
function $isArrayOf_sci_Range(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.ak)));
}
function $isArrayOf_scm_LinkedHashSet(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.dr)));
}
/** @constructor */
function $c_sci_ArraySeq() {
}
$p = $c_sci_ArraySeq.prototype = new $h_sci_AbstractSeq();
$p.constructor = $c_sci_ArraySeq;
/** @constructor */
function $h_sci_ArraySeq() {
}
$h_sci_ArraySeq.prototype = $p;
$p.e5 = (function(that) {
  return $f_sci_IndexedSeq__canEqual__O__Z(this, that);
});
$p.du = (function(o) {
  return $f_sci_IndexedSeq__sameElements__sc_IterableOnce__Z(this, o);
});
$p.aT = (function() {
  return "IndexedSeq";
});
$p.b4 = (function(len) {
  var x = this.h();
  return ((x === len) ? 0 : ((x < len) ? (-1) : 1));
});
$p.E = (function() {
  return this.h();
});
$p.dp = (function(z, f) {
  var array = this.aU();
  var b = z;
  var i = 0;
  while ((i < $m_jl_reflect_Array$().X(array))) {
    var a = $m_sr_ScalaRunTime$().L(array, i);
    b = f.cv(b, a);
    i = ((1 + i) | 0);
  }
  return b;
});
$p.aS = (function() {
  return "ArraySeq";
});
$p.ac = (function(xs, start, len) {
  var srcLen = this.h();
  var destLen = $m_jl_reflect_Array$().X(xs);
  var x = ((len < srcLen) ? len : srcLen);
  var y = ((destLen - start) | 0);
  var x$1 = ((x < y) ? x : y);
  var copied = ((x$1 > 0) ? x$1 : 0);
  if ((copied > 0)) {
    $m_s_Array$().bl(this.aU(), 0, xs, start, copied);
  }
  return copied;
});
$p.e3 = (function() {
  return 2147483647;
});
function $isArrayOf_sci_ArraySeq(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.J)));
}
/** @constructor */
function $c_sci_Range$Exclusive(start, end, step) {
  this.a5 = 0;
  this.bg = 0;
  this.a2 = 0;
  this.as = false;
  this.b1 = 0;
  this.bT = 0;
  $ct_sci_Range__I__I__I__(this, start, end, step);
}
$p = $c_sci_Range$Exclusive.prototype = new $h_sci_Range();
$p.constructor = $c_sci_Range$Exclusive;
/** @constructor */
function $h_sci_Range$Exclusive() {
}
$h_sci_Range$Exclusive.prototype = $p;
$p.b3 = (function() {
  return false;
});
var $d_sci_Range$Exclusive = new $TypeData().i($c_sci_Range$Exclusive, "scala.collection.immutable.Range$Exclusive", ({
  d4: 1,
  ak: 1,
  v: 1,
  q: 1,
  g: 1,
  e: 1,
  b: 1,
  i: 1,
  c: 1,
  h: 1,
  j: 1,
  p: 1,
  f: 1,
  k: 1,
  d: 1,
  w: 1,
  t: 1,
  x: 1,
  u: 1,
  m: 1,
  n: 1,
  z: 1,
  y: 1,
  s: 1,
  r: 1,
  a: 1
}));
/** @constructor */
function $c_sci_Range$Inclusive(start, end, step) {
  this.a5 = 0;
  this.bg = 0;
  this.a2 = 0;
  this.as = false;
  this.b1 = 0;
  this.bT = 0;
  $ct_sci_Range__I__I__I__(this, start, end, step);
}
$p = $c_sci_Range$Inclusive.prototype = new $h_sci_Range();
$p.constructor = $c_sci_Range$Inclusive;
/** @constructor */
function $h_sci_Range$Inclusive() {
}
$h_sci_Range$Inclusive.prototype = $p;
$p.b3 = (function() {
  return true;
});
var $d_sci_Range$Inclusive = new $TypeData().i($c_sci_Range$Inclusive, "scala.collection.immutable.Range$Inclusive", ({
  d5: 1,
  ak: 1,
  v: 1,
  q: 1,
  g: 1,
  e: 1,
  b: 1,
  i: 1,
  c: 1,
  h: 1,
  j: 1,
  p: 1,
  f: 1,
  k: 1,
  d: 1,
  w: 1,
  t: 1,
  x: 1,
  u: 1,
  m: 1,
  n: 1,
  z: 1,
  y: 1,
  s: 1,
  r: 1,
  a: 1
}));
function $ct_sci_Vector__AO__($thiz, prefix1) {
  $thiz.s = prefix1;
  return $thiz;
}
/** @constructor */
function $c_sci_Vector() {
  this.s = null;
}
$p = $c_sci_Vector.prototype = new $h_sci_AbstractSeq();
$p.constructor = $c_sci_Vector;
/** @constructor */
function $h_sci_Vector() {
}
$h_sci_Vector.prototype = $p;
$p.e5 = (function(that) {
  return $f_sci_IndexedSeq__canEqual__O__Z(this, that);
});
$p.du = (function(o) {
  return $f_sci_IndexedSeq__sameElements__sc_IterableOnce__Z(this, o);
});
$p.aT = (function() {
  return "IndexedSeq";
});
$p.b4 = (function(len) {
  var x = this.h();
  return ((x === len) ? 0 : ((x < len) ? (-1) : 1));
});
$p.E = (function() {
  return this.h();
});
$p.h = (function() {
  return ((this instanceof $c_sci_BigVector) ? this.W : this.s.a.length);
});
$p.m = (function() {
  return (($m_sci_Vector0$() === this) ? $m_sci_Vector$().fI : new $c_sci_NewVectorIterator(this, this.h(), this.b7()));
});
$p.aS = (function() {
  return "Vector";
});
$p.ac = (function(xs, start, len) {
  return this.m().ac(xs, start, len);
});
$p.e3 = (function() {
  return $m_sci_Vector$().fH;
});
$p.at = (function(index) {
  return $m_scg_CommonErrors$().bm(index, (((-1) + this.h()) | 0));
});
$p.dq = (function(f) {
  var c = this.b7();
  var i = 0;
  while ((i < c)) {
    var $x_1 = $m_sci_VectorStatics$();
    var idx = i;
    var c$1 = ((c / 2) | 0);
    var a = ((idx - c$1) | 0);
    $x_1.f9((((-1) + ((((1 + c$1) | 0) - ((a < 0) ? ((-a) | 0) : a)) | 0)) | 0), this.b6(i), f);
    i = ((1 + i) | 0);
  }
});
function $isArrayOf_sci_Vector(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.R)));
}
/** @constructor */
function $c_scm_ArraySeq() {
}
$p = $c_scm_ArraySeq.prototype = new $h_scm_AbstractSeq();
$p.constructor = $c_scm_ArraySeq;
/** @constructor */
function $h_scm_ArraySeq() {
}
$h_scm_ArraySeq.prototype = $p;
$p.aT = (function() {
  return "IndexedSeq";
});
$p.b4 = (function(len) {
  var x = this.h();
  return ((x === len) ? 0 : ((x < len) ? (-1) : 1));
});
$p.E = (function() {
  return this.h();
});
$p.aS = (function() {
  return "ArraySeq";
});
$p.ac = (function(xs, start, len) {
  var srcLen = this.h();
  var destLen = $m_jl_reflect_Array$().X(xs);
  var x = ((len < srcLen) ? len : srcLen);
  var y = ((destLen - start) | 0);
  var x$1 = ((x < y) ? x : y);
  var copied = ((x$1 > 0) ? x$1 : 0);
  if ((copied > 0)) {
    $m_s_Array$().bl(this.e4(), 0, xs, start, copied);
  }
  return copied;
});
$p.p = (function(other) {
  if ((other instanceof $c_scm_ArraySeq)) {
    if (($m_jl_reflect_Array$().X(this.e4()) !== $m_jl_reflect_Array$().X(other.e4()))) {
      return false;
    }
  }
  return $f_sc_Seq__equals__O__Z(this, other);
});
function $isArrayOf_scm_ArraySeq(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.al)));
}
/** @constructor */
function $c_sci_ArraySeq$ofBoolean(unsafeArray) {
  this.bu = null;
  this.bu = unsafeArray;
}
$p = $c_sci_ArraySeq$ofBoolean.prototype = new $h_sci_ArraySeq();
$p.constructor = $c_sci_ArraySeq$ofBoolean;
/** @constructor */
function $h_sci_ArraySeq$ofBoolean() {
}
$h_sci_ArraySeq$ofBoolean.prototype = $p;
$p.h = (function() {
  return this.bu.a.length;
});
$p.x = (function() {
  var this$1 = $m_s_util_hashing_MurmurHash3$();
  return this$1.hl(this.bu, this$1.a9);
});
$p.p = (function(that) {
  return ((that instanceof $c_sci_ArraySeq$ofBoolean) ? $m_ju_Arrays$().hV(this.bu, that.bu) : $f_sc_Seq__equals__O__Z(this, that));
});
$p.m = (function() {
  return new $c_sc_ArrayOps$ArrayIterator$mcZ$sp(this.bu);
});
$p.g8 = (function(i) {
  return this.bu.a[i];
});
$p.z = (function(v1) {
  return this.g8((v1 | 0));
});
$p.l = (function(i) {
  return this.g8(i);
});
$p.aU = (function() {
  return this.bu;
});
function $isArrayOf_sci_ArraySeq$ofBoolean(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.aO)));
}
var $d_sci_ArraySeq$ofBoolean = new $TypeData().i($c_sci_ArraySeq$ofBoolean, "scala.collection.immutable.ArraySeq$ofBoolean", ({
  aO: 1,
  J: 1,
  v: 1,
  q: 1,
  g: 1,
  e: 1,
  b: 1,
  i: 1,
  c: 1,
  h: 1,
  j: 1,
  p: 1,
  f: 1,
  k: 1,
  d: 1,
  w: 1,
  t: 1,
  x: 1,
  u: 1,
  m: 1,
  n: 1,
  z: 1,
  y: 1,
  s: 1,
  r: 1,
  M: 1,
  a: 1
}));
/** @constructor */
function $c_sci_ArraySeq$ofByte(unsafeArray) {
  this.bv = null;
  this.bv = unsafeArray;
}
$p = $c_sci_ArraySeq$ofByte.prototype = new $h_sci_ArraySeq();
$p.constructor = $c_sci_ArraySeq$ofByte;
/** @constructor */
function $h_sci_ArraySeq$ofByte() {
}
$h_sci_ArraySeq$ofByte.prototype = $p;
$p.h = (function() {
  return this.bv.a.length;
});
$p.fZ = (function(i) {
  return this.bv.a[i];
});
$p.x = (function() {
  var this$1 = $m_s_util_hashing_MurmurHash3$();
  return this$1.hf(this.bv, this$1.a9);
});
$p.p = (function(that) {
  return ((that instanceof $c_sci_ArraySeq$ofByte) ? $m_ju_Arrays$().hQ(this.bv, that.bv) : $f_sc_Seq__equals__O__Z(this, that));
});
$p.m = (function() {
  return new $c_sc_ArrayOps$ArrayIterator$mcB$sp(this.bv);
});
$p.z = (function(v1) {
  return this.fZ((v1 | 0));
});
$p.l = (function(i) {
  return this.fZ(i);
});
$p.aU = (function() {
  return this.bv;
});
function $isArrayOf_sci_ArraySeq$ofByte(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.aP)));
}
var $d_sci_ArraySeq$ofByte = new $TypeData().i($c_sci_ArraySeq$ofByte, "scala.collection.immutable.ArraySeq$ofByte", ({
  aP: 1,
  J: 1,
  v: 1,
  q: 1,
  g: 1,
  e: 1,
  b: 1,
  i: 1,
  c: 1,
  h: 1,
  j: 1,
  p: 1,
  f: 1,
  k: 1,
  d: 1,
  w: 1,
  t: 1,
  x: 1,
  u: 1,
  m: 1,
  n: 1,
  z: 1,
  y: 1,
  s: 1,
  r: 1,
  M: 1,
  a: 1
}));
/** @constructor */
function $c_sci_ArraySeq$ofChar(unsafeArray) {
  this.bd = null;
  this.bd = unsafeArray;
}
$p = $c_sci_ArraySeq$ofChar.prototype = new $h_sci_ArraySeq();
$p.constructor = $c_sci_ArraySeq$ofChar;
/** @constructor */
function $h_sci_ArraySeq$ofChar() {
}
$h_sci_ArraySeq$ofChar.prototype = $p;
$p.h = (function() {
  return this.bd.a.length;
});
$p.dm = (function(i) {
  return this.bd.a[i];
});
$p.x = (function() {
  var this$1 = $m_s_util_hashing_MurmurHash3$();
  return this$1.g9(this.bd, this$1.a9);
});
$p.p = (function(that) {
  return ((that instanceof $c_sci_ArraySeq$ofChar) ? $m_ju_Arrays$().gl(this.bd, that.bd) : $f_sc_Seq__equals__O__Z(this, that));
});
$p.m = (function() {
  return new $c_sc_ArrayOps$ArrayIterator$mcC$sp(this.bd);
});
$p.dl = (function(sb, start, sep, end) {
  return new $c_scm_ArraySeq$ofChar(this.bd).dl(sb, start, sep, end);
});
$p.z = (function(v1) {
  return $bC(this.dm((v1 | 0)));
});
$p.l = (function(i) {
  return $bC(this.dm(i));
});
$p.aU = (function() {
  return this.bd;
});
function $isArrayOf_sci_ArraySeq$ofChar(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.aQ)));
}
var $d_sci_ArraySeq$ofChar = new $TypeData().i($c_sci_ArraySeq$ofChar, "scala.collection.immutable.ArraySeq$ofChar", ({
  aQ: 1,
  J: 1,
  v: 1,
  q: 1,
  g: 1,
  e: 1,
  b: 1,
  i: 1,
  c: 1,
  h: 1,
  j: 1,
  p: 1,
  f: 1,
  k: 1,
  d: 1,
  w: 1,
  t: 1,
  x: 1,
  u: 1,
  m: 1,
  n: 1,
  z: 1,
  y: 1,
  s: 1,
  r: 1,
  M: 1,
  a: 1
}));
/** @constructor */
function $c_sci_ArraySeq$ofDouble(unsafeArray) {
  this.bw = null;
  this.bw = unsafeArray;
}
$p = $c_sci_ArraySeq$ofDouble.prototype = new $h_sci_ArraySeq();
$p.constructor = $c_sci_ArraySeq$ofDouble;
/** @constructor */
function $h_sci_ArraySeq$ofDouble() {
}
$h_sci_ArraySeq$ofDouble.prototype = $p;
$p.h = (function() {
  return this.bw.a.length;
});
$p.x = (function() {
  var this$1 = $m_s_util_hashing_MurmurHash3$();
  return this$1.hg(this.bw, this$1.a9);
});
$p.p = (function(that) {
  return ((that instanceof $c_sci_ArraySeq$ofDouble) ? $m_ju_Arrays$().hR(this.bw, that.bw) : $f_sc_Seq__equals__O__Z(this, that));
});
$p.m = (function() {
  return new $c_sc_ArrayOps$ArrayIterator$mcD$sp(this.bw);
});
$p.g4 = (function(i) {
  return this.bw.a[i];
});
$p.z = (function(v1) {
  return this.g4((v1 | 0));
});
$p.l = (function(i) {
  return this.g4(i);
});
$p.aU = (function() {
  return this.bw;
});
function $isArrayOf_sci_ArraySeq$ofDouble(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.aR)));
}
var $d_sci_ArraySeq$ofDouble = new $TypeData().i($c_sci_ArraySeq$ofDouble, "scala.collection.immutable.ArraySeq$ofDouble", ({
  aR: 1,
  J: 1,
  v: 1,
  q: 1,
  g: 1,
  e: 1,
  b: 1,
  i: 1,
  c: 1,
  h: 1,
  j: 1,
  p: 1,
  f: 1,
  k: 1,
  d: 1,
  w: 1,
  t: 1,
  x: 1,
  u: 1,
  m: 1,
  n: 1,
  z: 1,
  y: 1,
  s: 1,
  r: 1,
  M: 1,
  a: 1
}));
/** @constructor */
function $c_sci_ArraySeq$ofFloat(unsafeArray) {
  this.bx = null;
  this.bx = unsafeArray;
}
$p = $c_sci_ArraySeq$ofFloat.prototype = new $h_sci_ArraySeq();
$p.constructor = $c_sci_ArraySeq$ofFloat;
/** @constructor */
function $h_sci_ArraySeq$ofFloat() {
}
$h_sci_ArraySeq$ofFloat.prototype = $p;
$p.h = (function() {
  return this.bx.a.length;
});
$p.x = (function() {
  var this$1 = $m_s_util_hashing_MurmurHash3$();
  return this$1.hh(this.bx, this$1.a9);
});
$p.p = (function(that) {
  return ((that instanceof $c_sci_ArraySeq$ofFloat) ? $m_ju_Arrays$().hS(this.bx, that.bx) : $f_sc_Seq__equals__O__Z(this, that));
});
$p.m = (function() {
  return new $c_sc_ArrayOps$ArrayIterator$mcF$sp(this.bx);
});
$p.g5 = (function(i) {
  return this.bx.a[i];
});
$p.z = (function(v1) {
  return this.g5((v1 | 0));
});
$p.l = (function(i) {
  return this.g5(i);
});
$p.aU = (function() {
  return this.bx;
});
function $isArrayOf_sci_ArraySeq$ofFloat(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.aS)));
}
var $d_sci_ArraySeq$ofFloat = new $TypeData().i($c_sci_ArraySeq$ofFloat, "scala.collection.immutable.ArraySeq$ofFloat", ({
  aS: 1,
  J: 1,
  v: 1,
  q: 1,
  g: 1,
  e: 1,
  b: 1,
  i: 1,
  c: 1,
  h: 1,
  j: 1,
  p: 1,
  f: 1,
  k: 1,
  d: 1,
  w: 1,
  t: 1,
  x: 1,
  u: 1,
  m: 1,
  n: 1,
  z: 1,
  y: 1,
  s: 1,
  r: 1,
  M: 1,
  a: 1
}));
/** @constructor */
function $c_sci_ArraySeq$ofInt(unsafeArray) {
  this.by = null;
  this.by = unsafeArray;
}
$p = $c_sci_ArraySeq$ofInt.prototype = new $h_sci_ArraySeq();
$p.constructor = $c_sci_ArraySeq$ofInt;
/** @constructor */
function $h_sci_ArraySeq$ofInt() {
}
$h_sci_ArraySeq$ofInt.prototype = $p;
$p.h = (function() {
  return this.by.a.length;
});
$p.x = (function() {
  var this$1 = $m_s_util_hashing_MurmurHash3$();
  return this$1.ga(this.by, this$1.a9);
});
$p.p = (function(that) {
  return ((that instanceof $c_sci_ArraySeq$ofInt) ? $m_ju_Arrays$().f7(this.by, that.by) : $f_sc_Seq__equals__O__Z(this, that));
});
$p.m = (function() {
  return new $c_sc_ArrayOps$ArrayIterator$mcI$sp(this.by);
});
$p.bI = (function(i) {
  return this.by.a[i];
});
$p.z = (function(v1) {
  return this.bI((v1 | 0));
});
$p.l = (function(i) {
  return this.bI(i);
});
$p.aU = (function() {
  return this.by;
});
function $isArrayOf_sci_ArraySeq$ofInt(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.aT)));
}
var $d_sci_ArraySeq$ofInt = new $TypeData().i($c_sci_ArraySeq$ofInt, "scala.collection.immutable.ArraySeq$ofInt", ({
  aT: 1,
  J: 1,
  v: 1,
  q: 1,
  g: 1,
  e: 1,
  b: 1,
  i: 1,
  c: 1,
  h: 1,
  j: 1,
  p: 1,
  f: 1,
  k: 1,
  d: 1,
  w: 1,
  t: 1,
  x: 1,
  u: 1,
  m: 1,
  n: 1,
  z: 1,
  y: 1,
  s: 1,
  r: 1,
  M: 1,
  a: 1
}));
/** @constructor */
function $c_sci_ArraySeq$ofLong(unsafeArray) {
  this.bz = null;
  this.bz = unsafeArray;
}
$p = $c_sci_ArraySeq$ofLong.prototype = new $h_sci_ArraySeq();
$p.constructor = $c_sci_ArraySeq$ofLong;
/** @constructor */
function $h_sci_ArraySeq$ofLong() {
}
$h_sci_ArraySeq$ofLong.prototype = $p;
$p.h = (function() {
  return this.bz.a.length;
});
$p.x = (function() {
  var this$1 = $m_s_util_hashing_MurmurHash3$();
  return this$1.hi(this.bz, this$1.a9);
});
$p.p = (function(that) {
  return ((that instanceof $c_sci_ArraySeq$ofLong) ? $m_ju_Arrays$().hT(this.bz, that.bz) : $f_sc_Seq__equals__O__Z(this, that));
});
$p.m = (function() {
  return new $c_sc_ArrayOps$ArrayIterator$mcJ$sp(this.bz);
});
$p.g6 = (function(i) {
  return this.bz.a[i];
});
$p.z = (function(v1) {
  return this.g6((v1 | 0));
});
$p.l = (function(i) {
  return this.g6(i);
});
$p.aU = (function() {
  return this.bz;
});
function $isArrayOf_sci_ArraySeq$ofLong(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.aU)));
}
var $d_sci_ArraySeq$ofLong = new $TypeData().i($c_sci_ArraySeq$ofLong, "scala.collection.immutable.ArraySeq$ofLong", ({
  aU: 1,
  J: 1,
  v: 1,
  q: 1,
  g: 1,
  e: 1,
  b: 1,
  i: 1,
  c: 1,
  h: 1,
  j: 1,
  p: 1,
  f: 1,
  k: 1,
  d: 1,
  w: 1,
  t: 1,
  x: 1,
  u: 1,
  m: 1,
  n: 1,
  z: 1,
  y: 1,
  s: 1,
  r: 1,
  M: 1,
  a: 1
}));
/** @constructor */
function $c_sci_ArraySeq$ofRef(unsafeArray) {
  this.b0 = null;
  this.b0 = unsafeArray;
}
$p = $c_sci_ArraySeq$ofRef.prototype = new $h_sci_ArraySeq();
$p.constructor = $c_sci_ArraySeq$ofRef;
/** @constructor */
function $h_sci_ArraySeq$ofRef() {
}
$h_sci_ArraySeq$ofRef.prototype = $p;
$p.hP = (function() {
  return $m_s_reflect_ClassTag$().e2($objectGetClass(this.b0).r.Q());
});
$p.h = (function() {
  return this.b0.a.length;
});
$p.l = (function(i) {
  return this.b0.a[i];
});
$p.x = (function() {
  var this$1 = $m_s_util_hashing_MurmurHash3$();
  return this$1.he(this.b0, this$1.a9);
});
$p.p = (function(that) {
  return ((that instanceof $c_sci_ArraySeq$ofRef) ? $m_s_Array$().hW(this.b0, that.b0) : $f_sc_Seq__equals__O__Z(this, that));
});
$p.m = (function() {
  return $ct_sc_ArrayOps$ArrayIterator__O__(new $c_sc_ArrayOps$ArrayIterator(), this.b0);
});
$p.z = (function(v1) {
  return this.l((v1 | 0));
});
$p.aU = (function() {
  return this.b0;
});
function $isArrayOf_sci_ArraySeq$ofRef(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.aV)));
}
var $d_sci_ArraySeq$ofRef = new $TypeData().i($c_sci_ArraySeq$ofRef, "scala.collection.immutable.ArraySeq$ofRef", ({
  aV: 1,
  J: 1,
  v: 1,
  q: 1,
  g: 1,
  e: 1,
  b: 1,
  i: 1,
  c: 1,
  h: 1,
  j: 1,
  p: 1,
  f: 1,
  k: 1,
  d: 1,
  w: 1,
  t: 1,
  x: 1,
  u: 1,
  m: 1,
  n: 1,
  z: 1,
  y: 1,
  s: 1,
  r: 1,
  M: 1,
  a: 1
}));
/** @constructor */
function $c_sci_ArraySeq$ofShort(unsafeArray) {
  this.bA = null;
  this.bA = unsafeArray;
}
$p = $c_sci_ArraySeq$ofShort.prototype = new $h_sci_ArraySeq();
$p.constructor = $c_sci_ArraySeq$ofShort;
/** @constructor */
function $h_sci_ArraySeq$ofShort() {
}
$h_sci_ArraySeq$ofShort.prototype = $p;
$p.h = (function() {
  return this.bA.a.length;
});
$p.g1 = (function(i) {
  return this.bA.a[i];
});
$p.x = (function() {
  var this$1 = $m_s_util_hashing_MurmurHash3$();
  return this$1.hj(this.bA, this$1.a9);
});
$p.p = (function(that) {
  return ((that instanceof $c_sci_ArraySeq$ofShort) ? $m_ju_Arrays$().hU(this.bA, that.bA) : $f_sc_Seq__equals__O__Z(this, that));
});
$p.m = (function() {
  return new $c_sc_ArrayOps$ArrayIterator$mcS$sp(this.bA);
});
$p.z = (function(v1) {
  return this.g1((v1 | 0));
});
$p.l = (function(i) {
  return this.g1(i);
});
$p.aU = (function() {
  return this.bA;
});
function $isArrayOf_sci_ArraySeq$ofShort(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.aW)));
}
var $d_sci_ArraySeq$ofShort = new $TypeData().i($c_sci_ArraySeq$ofShort, "scala.collection.immutable.ArraySeq$ofShort", ({
  aW: 1,
  J: 1,
  v: 1,
  q: 1,
  g: 1,
  e: 1,
  b: 1,
  i: 1,
  c: 1,
  h: 1,
  j: 1,
  p: 1,
  f: 1,
  k: 1,
  d: 1,
  w: 1,
  t: 1,
  x: 1,
  u: 1,
  m: 1,
  n: 1,
  z: 1,
  y: 1,
  s: 1,
  r: 1,
  M: 1,
  a: 1
}));
/** @constructor */
function $c_sci_ArraySeq$ofUnit(unsafeArray) {
  this.bQ = null;
  this.bQ = unsafeArray;
}
$p = $c_sci_ArraySeq$ofUnit.prototype = new $h_sci_ArraySeq();
$p.constructor = $c_sci_ArraySeq$ofUnit;
/** @constructor */
function $h_sci_ArraySeq$ofUnit() {
}
$h_sci_ArraySeq$ofUnit.prototype = $p;
$p.h = (function() {
  return this.bQ.a.length;
});
$p.x = (function() {
  var this$1 = $m_s_util_hashing_MurmurHash3$();
  return this$1.hk(this.bQ, this$1.a9);
});
$p.p = (function(that) {
  return ((that instanceof $c_sci_ArraySeq$ofUnit) ? (this.bQ.a.length === that.bQ.a.length) : $f_sc_Seq__equals__O__Z(this, that));
});
$p.m = (function() {
  return new $c_sc_ArrayOps$ArrayIterator$mcV$sp(this.bQ);
});
$p.g7 = (function(i) {
});
$p.z = (function(v1) {
  this.g7((v1 | 0));
});
$p.l = (function(i) {
  this.g7(i);
});
$p.aU = (function() {
  return this.bQ;
});
function $isArrayOf_sci_ArraySeq$ofUnit(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.aX)));
}
var $d_sci_ArraySeq$ofUnit = new $TypeData().i($c_sci_ArraySeq$ofUnit, "scala.collection.immutable.ArraySeq$ofUnit", ({
  aX: 1,
  J: 1,
  v: 1,
  q: 1,
  g: 1,
  e: 1,
  b: 1,
  i: 1,
  c: 1,
  h: 1,
  j: 1,
  p: 1,
  f: 1,
  k: 1,
  d: 1,
  w: 1,
  t: 1,
  x: 1,
  u: 1,
  m: 1,
  n: 1,
  z: 1,
  y: 1,
  s: 1,
  r: 1,
  M: 1,
  a: 1
}));
function $p_sci_List__loop$2__I__sci_List__I__I($thiz, i, xs, len$1) {
  while (true) {
    if ((i === len$1)) {
      return (xs.P() ? 0 : 1);
    } else if (xs.P()) {
      return (-1);
    } else {
      var temp$i = ((1 + i) | 0);
      var temp$xs = xs.b5();
      i = temp$i;
      xs = temp$xs;
    }
  }
}
function $p_sci_List__listEq$1__sci_List__sci_List__Z($thiz, a, b) {
  while (true) {
    if ((a === b)) {
      return true;
    } else {
      var aEmpty = a.P();
      var bEmpty = b.P();
      if (((!(aEmpty || bEmpty)) && $m_sr_BoxesRunTime$().al(a.bJ(), b.bJ()))) {
        var temp$a = a.b5();
        var temp$b = b.b5();
        a = temp$a;
        b = temp$b;
      } else {
        return (aEmpty && bEmpty);
      }
    }
  }
}
/** @constructor */
function $c_sci_List() {
}
$p = $c_sci_List.prototype = new $h_sci_AbstractSeq();
$p.constructor = $c_sci_List;
/** @constructor */
function $h_sci_List() {
}
$h_sci_List.prototype = $p;
$p.aT = (function() {
  return "LinearSeq";
});
$p.l = (function(n) {
  return $f_sc_LinearSeqOps__apply__I__O(this, n);
});
$p.dp = (function(z, op) {
  return $f_sc_LinearSeqOps__foldLeft__O__F2__O(this, z, op);
});
$p.du = (function(that) {
  return $f_sc_LinearSeqOps__sameElements__sc_IterableOnce__Z(this, that);
});
$p.P = (function() {
  return (this === $m_sci_Nil$());
});
$p.dq = (function(f) {
  var these = this;
  while ((!these.P())) {
    f.z(these.bJ());
    these = these.b5();
  }
});
$p.h = (function() {
  var these = this;
  var len = 0;
  while ((!these.P())) {
    len = ((1 + len) | 0);
    these = these.b5();
  }
  return len;
});
$p.b4 = (function(len) {
  return ((len < 0) ? 1 : $p_sci_List__loop$2__I__sci_List__I__I(this, 0, this, len));
});
$p.aS = (function() {
  return "List";
});
$p.p = (function(o) {
  return ((o instanceof $c_sci_List) ? $p_sci_List__listEq$1__sci_List__sci_List__Z(this, this, o) : $f_sc_Seq__equals__O__Z(this, o));
});
$p.z = (function(v1) {
  return $f_sc_LinearSeqOps__apply__I__O(this, (v1 | 0));
});
$p.hM = (function(n) {
  return $p_sc_StrictOptimizedLinearSeqOps__loop$2__I__sc_LinearSeq__sc_LinearSeq(this, n, this);
});
function $isArrayOf_sci_List(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.aY)));
}
/** @constructor */
function $c_sci_VectorImpl() {
  this.s = null;
}
$p = $c_sci_VectorImpl.prototype = new $h_sci_Vector();
$p.constructor = $c_sci_VectorImpl;
/** @constructor */
function $h_sci_VectorImpl() {
}
$h_sci_VectorImpl.prototype = $p;
/** @constructor */
function $c_scm_ArraySeq$ofChar(array) {
  this.aK = null;
  this.aK = array;
}
$p = $c_scm_ArraySeq$ofChar.prototype = new $h_scm_ArraySeq();
$p.constructor = $c_scm_ArraySeq$ofChar;
/** @constructor */
function $h_scm_ArraySeq$ofChar() {
}
$h_scm_ArraySeq$ofChar.prototype = $p;
$p.h = (function() {
  return this.aK.a.length;
});
$p.dm = (function(index) {
  return this.aK.a[index];
});
$p.x = (function() {
  var this$1 = $m_s_util_hashing_MurmurHash3$();
  return this$1.g9(this.aK, this$1.a9);
});
$p.p = (function(that) {
  return ((that instanceof $c_scm_ArraySeq$ofChar) ? $m_ju_Arrays$().gl(this.aK, that.aK) : $c_scm_ArraySeq.prototype.p.call(this, that));
});
$p.m = (function() {
  return new $c_sc_ArrayOps$ArrayIterator$mcC$sp(this.aK);
});
$p.dl = (function(sb, start, sep, end) {
  var jsb = sb.aB;
  if ((start.length !== 0)) {
    jsb.F = (("" + jsb.F) + start);
  }
  var len = this.aK.a.length;
  if ((len !== 0)) {
    if ((sep === "")) {
      jsb.hd(this.aK);
    } else {
      jsb.h();
      var c = this.aK.a[0];
      var str = ("" + $cToS(c));
      jsb.F = (jsb.F + str);
      var i = 1;
      while ((i < len)) {
        jsb.F = (("" + jsb.F) + sep);
        var c$1 = this.aK.a[i];
        var str$1 = ("" + $cToS(c$1));
        jsb.F = (jsb.F + str$1);
        i = ((1 + i) | 0);
      }
    }
  }
  if ((end.length !== 0)) {
    jsb.F = (("" + jsb.F) + end);
  }
  return sb;
});
$p.z = (function(v1) {
  return $bC(this.dm((v1 | 0)));
});
$p.l = (function(i) {
  return $bC(this.dm(i));
});
$p.e4 = (function() {
  return this.aK;
});
function $isArrayOf_scm_ArraySeq$ofChar(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.b1)));
}
var $d_scm_ArraySeq$ofChar = new $TypeData().i($c_scm_ArraySeq$ofChar, "scala.collection.mutable.ArraySeq$ofChar", ({
  b1: 1,
  al: 1,
  a5: 1,
  q: 1,
  g: 1,
  e: 1,
  b: 1,
  i: 1,
  c: 1,
  h: 1,
  j: 1,
  p: 1,
  f: 1,
  k: 1,
  d: 1,
  aa: 1,
  a2: 1,
  ab: 1,
  a1: 1,
  N: 1,
  a8: 1,
  m: 1,
  n: 1,
  a9: 1,
  s: 1,
  r: 1,
  a: 1
}));
/** @constructor */
function $c_scm_ArraySeq$ofInt(array) {
  this.bD = null;
  this.bD = array;
}
$p = $c_scm_ArraySeq$ofInt.prototype = new $h_scm_ArraySeq();
$p.constructor = $c_scm_ArraySeq$ofInt;
/** @constructor */
function $h_scm_ArraySeq$ofInt() {
}
$h_scm_ArraySeq$ofInt.prototype = $p;
$p.h = (function() {
  return this.bD.a.length;
});
$p.x = (function() {
  var this$1 = $m_s_util_hashing_MurmurHash3$();
  return this$1.ga(this.bD, this$1.a9);
});
$p.p = (function(that) {
  return ((that instanceof $c_scm_ArraySeq$ofInt) ? $m_ju_Arrays$().f7(this.bD, that.bD) : $c_scm_ArraySeq.prototype.p.call(this, that));
});
$p.m = (function() {
  return new $c_sc_ArrayOps$ArrayIterator$mcI$sp(this.bD);
});
$p.bI = (function(index) {
  return this.bD.a[index];
});
$p.z = (function(v1) {
  return this.bI((v1 | 0));
});
$p.l = (function(i) {
  return this.bI(i);
});
$p.e4 = (function() {
  return this.bD;
});
function $isArrayOf_scm_ArraySeq$ofInt(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.b2)));
}
var $d_scm_ArraySeq$ofInt = new $TypeData().i($c_scm_ArraySeq$ofInt, "scala.collection.mutable.ArraySeq$ofInt", ({
  b2: 1,
  al: 1,
  a5: 1,
  q: 1,
  g: 1,
  e: 1,
  b: 1,
  i: 1,
  c: 1,
  h: 1,
  j: 1,
  p: 1,
  f: 1,
  k: 1,
  d: 1,
  aa: 1,
  a2: 1,
  ab: 1,
  a1: 1,
  N: 1,
  a8: 1,
  m: 1,
  n: 1,
  a9: 1,
  s: 1,
  r: 1,
  a: 1
}));
function $ct_sci_BigVector__AO__AO__I__($thiz, _prefix1, suffix1, length0) {
  $thiz.M = suffix1;
  $thiz.W = length0;
  $ct_sci_Vector__AO__($thiz, _prefix1);
  return $thiz;
}
/** @constructor */
function $c_sci_BigVector() {
  this.s = null;
  this.M = null;
  this.W = 0;
}
$p = $c_sci_BigVector.prototype = new $h_sci_VectorImpl();
$p.constructor = $c_sci_BigVector;
/** @constructor */
function $h_sci_BigVector() {
}
$h_sci_BigVector.prototype = $p;
function $isArrayOf_sci_BigVector(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.U)));
}
/** @constructor */
function $c_sci_Vector1(_data1) {
  this.s = null;
  $ct_sci_Vector__AO__(this, _data1);
}
$p = $c_sci_Vector1.prototype = new $h_sci_VectorImpl();
$p.constructor = $c_sci_Vector1;
/** @constructor */
function $h_sci_Vector1() {
}
$h_sci_Vector1.prototype = $p;
$p.l = (function(index) {
  if (((index >= 0) && (index < this.s.a.length))) {
    return this.s.a[index];
  } else {
    throw this.at(index);
  }
});
$p.b7 = (function() {
  return 1;
});
$p.b6 = (function(idx) {
  return this.s;
});
$p.z = (function(v1) {
  var index = (v1 | 0);
  if (((index >= 0) && (index < this.s.a.length))) {
    return this.s.a[index];
  } else {
    throw this.at(index);
  }
});
var $d_sci_Vector1 = new $TypeData().i($c_sci_Vector1, "scala.collection.immutable.Vector1", ({
  d9: 1,
  V: 1,
  R: 1,
  v: 1,
  q: 1,
  g: 1,
  e: 1,
  b: 1,
  i: 1,
  c: 1,
  h: 1,
  j: 1,
  p: 1,
  f: 1,
  k: 1,
  d: 1,
  w: 1,
  t: 1,
  x: 1,
  u: 1,
  m: 1,
  n: 1,
  z: 1,
  y: 1,
  s: 1,
  r: 1,
  P: 1,
  a: 1
}));
/** @constructor */
function $c_sci_Nil$() {
}
$p = $c_sci_Nil$.prototype = new $h_sci_List();
$p.constructor = $c_sci_Nil$;
/** @constructor */
function $h_sci_Nil$() {
}
$h_sci_Nil$.prototype = $p;
$p.ic = (function() {
  throw $ct_ju_NoSuchElementException__T__(new $c_ju_NoSuchElementException(), "head of empty list");
});
$p.j2 = (function() {
  throw new $c_jl_UnsupportedOperationException("tail of empty list");
});
$p.E = (function() {
  return 0;
});
$p.m = (function() {
  return $m_sc_Iterator$().Q;
});
$p.af = (function() {
  return "Nil";
});
$p.ad = (function() {
  return 0;
});
$p.ae = (function(x$1) {
  return $m_sr_Statics$().eb(x$1);
});
$p.av = (function() {
  return new $c_sr_ScalaRunTime$$anon$1(this);
});
$p.b5 = (function() {
  this.j2();
});
$p.bJ = (function() {
  this.ic();
});
var $d_sci_Nil$ = new $TypeData().i($c_sci_Nil$, "scala.collection.immutable.Nil$", ({
  d2: 1,
  aY: 1,
  v: 1,
  q: 1,
  g: 1,
  e: 1,
  b: 1,
  i: 1,
  c: 1,
  h: 1,
  j: 1,
  p: 1,
  f: 1,
  k: 1,
  d: 1,
  w: 1,
  t: 1,
  x: 1,
  cZ: 1,
  ah: 1,
  cQ: 1,
  d0: 1,
  cV: 1,
  s: 1,
  r: 1,
  y: 1,
  P: 1,
  a: 1,
  F: 1
}));
var $n_sci_Nil$;
function $m_sci_Nil$() {
  if ((!$n_sci_Nil$)) {
    $n_sci_Nil$ = new $c_sci_Nil$();
  }
  return $n_sci_Nil$;
}
/** @constructor */
function $c_sci_Vector0$() {
  this.s = null;
  this.M = null;
  this.W = 0;
  $ct_sci_BigVector__AO__AO__I__(this, $m_sci_VectorStatics$().eW, $m_sci_VectorStatics$().eW, 0);
}
$p = $c_sci_Vector0$.prototype = new $h_sci_BigVector();
$p.constructor = $c_sci_Vector0$;
/** @constructor */
function $h_sci_Vector0$() {
}
$h_sci_Vector0$.prototype = $p;
$p.g0 = (function(index) {
  throw this.at(index);
});
$p.b7 = (function() {
  return 0;
});
$p.b6 = (function(idx) {
  return null;
});
$p.p = (function(o) {
  return ((this === o) || ((!(o instanceof $c_sci_Vector)) && $f_sc_Seq__equals__O__Z(this, o)));
});
$p.at = (function(index) {
  return $ct_jl_IndexOutOfBoundsException__T__(new $c_jl_IndexOutOfBoundsException(), (index + " is out of bounds (empty vector)"));
});
$p.z = (function(v1) {
  this.g0((v1 | 0));
});
$p.l = (function(i) {
  this.g0(i);
});
var $d_sci_Vector0$ = new $TypeData().i($c_sci_Vector0$, "scala.collection.immutable.Vector0$", ({
  d8: 1,
  U: 1,
  V: 1,
  R: 1,
  v: 1,
  q: 1,
  g: 1,
  e: 1,
  b: 1,
  i: 1,
  c: 1,
  h: 1,
  j: 1,
  p: 1,
  f: 1,
  k: 1,
  d: 1,
  w: 1,
  t: 1,
  x: 1,
  u: 1,
  m: 1,
  n: 1,
  z: 1,
  y: 1,
  s: 1,
  r: 1,
  P: 1,
  a: 1
}));
var $n_sci_Vector0$;
function $m_sci_Vector0$() {
  if ((!$n_sci_Vector0$)) {
    $n_sci_Vector0$ = new $c_sci_Vector0$();
  }
  return $n_sci_Vector0$;
}
/** @constructor */
function $c_sci_Vector2(_prefix1, len1, data2, _suffix1, _length0) {
  this.s = null;
  this.M = null;
  this.W = 0;
  this.dW = 0;
  this.bX = null;
  this.dW = len1;
  this.bX = data2;
  $ct_sci_BigVector__AO__AO__I__(this, _prefix1, _suffix1, _length0);
}
$p = $c_sci_Vector2.prototype = new $h_sci_BigVector();
$p.constructor = $c_sci_Vector2;
/** @constructor */
function $h_sci_Vector2() {
}
$h_sci_Vector2.prototype = $p;
$p.l = (function(index) {
  if (((index >= 0) && (index < this.W))) {
    var io = ((index - this.dW) | 0);
    if ((io >= 0)) {
      var i2 = ((io >>> 5) | 0);
      var i1 = (31 & io);
      return ((i2 < this.bX.a.length) ? this.bX.a[i2].a[i1] : this.M.a[(31 & io)]);
    } else {
      return this.s.a[index];
    }
  } else {
    throw this.at(index);
  }
});
$p.b7 = (function() {
  return 3;
});
$p.b6 = (function(idx) {
  switch (idx) {
    case 0: {
      return this.s;
      break;
    }
    case 1: {
      return this.bX;
      break;
    }
    case 2: {
      return this.M;
      break;
    }
    default: {
      throw new $c_s_MatchError(idx);
    }
  }
});
$p.z = (function(v1) {
  var index = (v1 | 0);
  if (((index >= 0) && (index < this.W))) {
    var io = ((index - this.dW) | 0);
    if ((io >= 0)) {
      var i2 = ((io >>> 5) | 0);
      var i1 = (31 & io);
      return ((i2 < this.bX.a.length) ? this.bX.a[i2].a[i1] : this.M.a[(31 & io)]);
    } else {
      return this.s.a[index];
    }
  } else {
    throw this.at(index);
  }
});
var $d_sci_Vector2 = new $TypeData().i($c_sci_Vector2, "scala.collection.immutable.Vector2", ({
  da: 1,
  U: 1,
  V: 1,
  R: 1,
  v: 1,
  q: 1,
  g: 1,
  e: 1,
  b: 1,
  i: 1,
  c: 1,
  h: 1,
  j: 1,
  p: 1,
  f: 1,
  k: 1,
  d: 1,
  w: 1,
  t: 1,
  x: 1,
  u: 1,
  m: 1,
  n: 1,
  z: 1,
  y: 1,
  s: 1,
  r: 1,
  P: 1,
  a: 1
}));
/** @constructor */
function $c_sci_Vector3(_prefix1, len1, prefix2, len12, data3, suffix2, _suffix1, _length0) {
  this.s = null;
  this.M = null;
  this.W = 0;
  this.cU = 0;
  this.cV = null;
  this.dX = 0;
  this.bY = null;
  this.bZ = null;
  this.cU = len1;
  this.cV = prefix2;
  this.dX = len12;
  this.bY = data3;
  this.bZ = suffix2;
  $ct_sci_BigVector__AO__AO__I__(this, _prefix1, _suffix1, _length0);
}
$p = $c_sci_Vector3.prototype = new $h_sci_BigVector();
$p.constructor = $c_sci_Vector3;
/** @constructor */
function $h_sci_Vector3() {
}
$h_sci_Vector3.prototype = $p;
$p.l = (function(index) {
  if (((index >= 0) && (index < this.W))) {
    var io = ((index - this.dX) | 0);
    if ((io >= 0)) {
      var i3 = ((io >>> 10) | 0);
      var i2 = (31 & ((io >>> 5) | 0));
      var i1 = (31 & io);
      return ((i3 < this.bY.a.length) ? this.bY.a[i3].a[i2].a[i1] : ((i2 < this.bZ.a.length) ? this.bZ.a[i2].a[i1] : this.M.a[i1]));
    } else if ((index >= this.cU)) {
      var io$2 = ((index - this.cU) | 0);
      return this.cV.a[((io$2 >>> 5) | 0)].a[(31 & io$2)];
    } else {
      return this.s.a[index];
    }
  } else {
    throw this.at(index);
  }
});
$p.b7 = (function() {
  return 5;
});
$p.b6 = (function(idx) {
  switch (idx) {
    case 0: {
      return this.s;
      break;
    }
    case 1: {
      return this.cV;
      break;
    }
    case 2: {
      return this.bY;
      break;
    }
    case 3: {
      return this.bZ;
      break;
    }
    case 4: {
      return this.M;
      break;
    }
    default: {
      throw new $c_s_MatchError(idx);
    }
  }
});
$p.z = (function(v1) {
  var index = (v1 | 0);
  if (((index >= 0) && (index < this.W))) {
    var io = ((index - this.dX) | 0);
    if ((io >= 0)) {
      var i3 = ((io >>> 10) | 0);
      var i2 = (31 & ((io >>> 5) | 0));
      var i1 = (31 & io);
      return ((i3 < this.bY.a.length) ? this.bY.a[i3].a[i2].a[i1] : ((i2 < this.bZ.a.length) ? this.bZ.a[i2].a[i1] : this.M.a[i1]));
    } else if ((index >= this.cU)) {
      var io$2 = ((index - this.cU) | 0);
      return this.cV.a[((io$2 >>> 5) | 0)].a[(31 & io$2)];
    } else {
      return this.s.a[index];
    }
  } else {
    throw this.at(index);
  }
});
var $d_sci_Vector3 = new $TypeData().i($c_sci_Vector3, "scala.collection.immutable.Vector3", ({
  db: 1,
  U: 1,
  V: 1,
  R: 1,
  v: 1,
  q: 1,
  g: 1,
  e: 1,
  b: 1,
  i: 1,
  c: 1,
  h: 1,
  j: 1,
  p: 1,
  f: 1,
  k: 1,
  d: 1,
  w: 1,
  t: 1,
  x: 1,
  u: 1,
  m: 1,
  n: 1,
  z: 1,
  y: 1,
  s: 1,
  r: 1,
  P: 1,
  a: 1
}));
/** @constructor */
function $c_sci_Vector4(_prefix1, len1, prefix2, len12, prefix3, len123, data4, suffix3, suffix2, _suffix1, _length0) {
  this.s = null;
  this.M = null;
  this.W = 0;
  this.cW = 0;
  this.cY = null;
  this.cX = 0;
  this.cZ = null;
  this.dY = 0;
  this.c0 = null;
  this.c2 = null;
  this.c1 = null;
  this.cW = len1;
  this.cY = prefix2;
  this.cX = len12;
  this.cZ = prefix3;
  this.dY = len123;
  this.c0 = data4;
  this.c2 = suffix3;
  this.c1 = suffix2;
  $ct_sci_BigVector__AO__AO__I__(this, _prefix1, _suffix1, _length0);
}
$p = $c_sci_Vector4.prototype = new $h_sci_BigVector();
$p.constructor = $c_sci_Vector4;
/** @constructor */
function $h_sci_Vector4() {
}
$h_sci_Vector4.prototype = $p;
$p.l = (function(index) {
  if (((index >= 0) && (index < this.W))) {
    var io = ((index - this.dY) | 0);
    if ((io >= 0)) {
      var i4 = ((io >>> 15) | 0);
      var i3 = (31 & ((io >>> 10) | 0));
      var i2 = (31 & ((io >>> 5) | 0));
      var i1 = (31 & io);
      return ((i4 < this.c0.a.length) ? this.c0.a[i4].a[i3].a[i2].a[i1] : ((i3 < this.c2.a.length) ? this.c2.a[i3].a[i2].a[i1] : ((i2 < this.c1.a.length) ? this.c1.a[i2].a[i1] : this.M.a[i1])));
    } else if ((index >= this.cX)) {
      var io$2 = ((index - this.cX) | 0);
      return this.cZ.a[((io$2 >>> 10) | 0)].a[(31 & ((io$2 >>> 5) | 0))].a[(31 & io$2)];
    } else if ((index >= this.cW)) {
      var io$3 = ((index - this.cW) | 0);
      return this.cY.a[((io$3 >>> 5) | 0)].a[(31 & io$3)];
    } else {
      return this.s.a[index];
    }
  } else {
    throw this.at(index);
  }
});
$p.b7 = (function() {
  return 7;
});
$p.b6 = (function(idx) {
  switch (idx) {
    case 0: {
      return this.s;
      break;
    }
    case 1: {
      return this.cY;
      break;
    }
    case 2: {
      return this.cZ;
      break;
    }
    case 3: {
      return this.c0;
      break;
    }
    case 4: {
      return this.c2;
      break;
    }
    case 5: {
      return this.c1;
      break;
    }
    case 6: {
      return this.M;
      break;
    }
    default: {
      throw new $c_s_MatchError(idx);
    }
  }
});
$p.z = (function(v1) {
  var index = (v1 | 0);
  if (((index >= 0) && (index < this.W))) {
    var io = ((index - this.dY) | 0);
    if ((io >= 0)) {
      var i4 = ((io >>> 15) | 0);
      var i3 = (31 & ((io >>> 10) | 0));
      var i2 = (31 & ((io >>> 5) | 0));
      var i1 = (31 & io);
      return ((i4 < this.c0.a.length) ? this.c0.a[i4].a[i3].a[i2].a[i1] : ((i3 < this.c2.a.length) ? this.c2.a[i3].a[i2].a[i1] : ((i2 < this.c1.a.length) ? this.c1.a[i2].a[i1] : this.M.a[i1])));
    } else if ((index >= this.cX)) {
      var io$2 = ((index - this.cX) | 0);
      return this.cZ.a[((io$2 >>> 10) | 0)].a[(31 & ((io$2 >>> 5) | 0))].a[(31 & io$2)];
    } else if ((index >= this.cW)) {
      var io$3 = ((index - this.cW) | 0);
      return this.cY.a[((io$3 >>> 5) | 0)].a[(31 & io$3)];
    } else {
      return this.s.a[index];
    }
  } else {
    throw this.at(index);
  }
});
var $d_sci_Vector4 = new $TypeData().i($c_sci_Vector4, "scala.collection.immutable.Vector4", ({
  dc: 1,
  U: 1,
  V: 1,
  R: 1,
  v: 1,
  q: 1,
  g: 1,
  e: 1,
  b: 1,
  i: 1,
  c: 1,
  h: 1,
  j: 1,
  p: 1,
  f: 1,
  k: 1,
  d: 1,
  w: 1,
  t: 1,
  x: 1,
  u: 1,
  m: 1,
  n: 1,
  z: 1,
  y: 1,
  s: 1,
  r: 1,
  P: 1,
  a: 1
}));
/** @constructor */
function $c_sci_Vector5(_prefix1, len1, prefix2, len12, prefix3, len123, prefix4, len1234, data5, suffix4, suffix3, suffix2, _suffix1, _length0) {
  this.s = null;
  this.M = null;
  this.W = 0;
  this.d0 = 0;
  this.d3 = null;
  this.d1 = 0;
  this.d4 = null;
  this.d2 = 0;
  this.d5 = null;
  this.dZ = 0;
  this.c3 = null;
  this.c6 = null;
  this.c5 = null;
  this.c4 = null;
  this.d0 = len1;
  this.d3 = prefix2;
  this.d1 = len12;
  this.d4 = prefix3;
  this.d2 = len123;
  this.d5 = prefix4;
  this.dZ = len1234;
  this.c3 = data5;
  this.c6 = suffix4;
  this.c5 = suffix3;
  this.c4 = suffix2;
  $ct_sci_BigVector__AO__AO__I__(this, _prefix1, _suffix1, _length0);
}
$p = $c_sci_Vector5.prototype = new $h_sci_BigVector();
$p.constructor = $c_sci_Vector5;
/** @constructor */
function $h_sci_Vector5() {
}
$h_sci_Vector5.prototype = $p;
$p.l = (function(index) {
  if (((index >= 0) && (index < this.W))) {
    var io = ((index - this.dZ) | 0);
    if ((io >= 0)) {
      var i5 = ((io >>> 20) | 0);
      var i4 = (31 & ((io >>> 15) | 0));
      var i3 = (31 & ((io >>> 10) | 0));
      var i2 = (31 & ((io >>> 5) | 0));
      var i1 = (31 & io);
      return ((i5 < this.c3.a.length) ? this.c3.a[i5].a[i4].a[i3].a[i2].a[i1] : ((i4 < this.c6.a.length) ? this.c6.a[i4].a[i3].a[i2].a[i1] : ((i3 < this.c5.a.length) ? this.c5.a[i3].a[i2].a[i1] : ((i2 < this.c4.a.length) ? this.c4.a[i2].a[i1] : this.M.a[i1]))));
    } else if ((index >= this.d2)) {
      var io$2 = ((index - this.d2) | 0);
      return this.d5.a[((io$2 >>> 15) | 0)].a[(31 & ((io$2 >>> 10) | 0))].a[(31 & ((io$2 >>> 5) | 0))].a[(31 & io$2)];
    } else if ((index >= this.d1)) {
      var io$3 = ((index - this.d1) | 0);
      return this.d4.a[((io$3 >>> 10) | 0)].a[(31 & ((io$3 >>> 5) | 0))].a[(31 & io$3)];
    } else if ((index >= this.d0)) {
      var io$4 = ((index - this.d0) | 0);
      return this.d3.a[((io$4 >>> 5) | 0)].a[(31 & io$4)];
    } else {
      return this.s.a[index];
    }
  } else {
    throw this.at(index);
  }
});
$p.b7 = (function() {
  return 9;
});
$p.b6 = (function(idx) {
  switch (idx) {
    case 0: {
      return this.s;
      break;
    }
    case 1: {
      return this.d3;
      break;
    }
    case 2: {
      return this.d4;
      break;
    }
    case 3: {
      return this.d5;
      break;
    }
    case 4: {
      return this.c3;
      break;
    }
    case 5: {
      return this.c6;
      break;
    }
    case 6: {
      return this.c5;
      break;
    }
    case 7: {
      return this.c4;
      break;
    }
    case 8: {
      return this.M;
      break;
    }
    default: {
      throw new $c_s_MatchError(idx);
    }
  }
});
$p.z = (function(v1) {
  var index = (v1 | 0);
  if (((index >= 0) && (index < this.W))) {
    var io = ((index - this.dZ) | 0);
    if ((io >= 0)) {
      var i5 = ((io >>> 20) | 0);
      var i4 = (31 & ((io >>> 15) | 0));
      var i3 = (31 & ((io >>> 10) | 0));
      var i2 = (31 & ((io >>> 5) | 0));
      var i1 = (31 & io);
      return ((i5 < this.c3.a.length) ? this.c3.a[i5].a[i4].a[i3].a[i2].a[i1] : ((i4 < this.c6.a.length) ? this.c6.a[i4].a[i3].a[i2].a[i1] : ((i3 < this.c5.a.length) ? this.c5.a[i3].a[i2].a[i1] : ((i2 < this.c4.a.length) ? this.c4.a[i2].a[i1] : this.M.a[i1]))));
    } else if ((index >= this.d2)) {
      var io$2 = ((index - this.d2) | 0);
      return this.d5.a[((io$2 >>> 15) | 0)].a[(31 & ((io$2 >>> 10) | 0))].a[(31 & ((io$2 >>> 5) | 0))].a[(31 & io$2)];
    } else if ((index >= this.d1)) {
      var io$3 = ((index - this.d1) | 0);
      return this.d4.a[((io$3 >>> 10) | 0)].a[(31 & ((io$3 >>> 5) | 0))].a[(31 & io$3)];
    } else if ((index >= this.d0)) {
      var io$4 = ((index - this.d0) | 0);
      return this.d3.a[((io$4 >>> 5) | 0)].a[(31 & io$4)];
    } else {
      return this.s.a[index];
    }
  } else {
    throw this.at(index);
  }
});
var $d_sci_Vector5 = new $TypeData().i($c_sci_Vector5, "scala.collection.immutable.Vector5", ({
  dd: 1,
  U: 1,
  V: 1,
  R: 1,
  v: 1,
  q: 1,
  g: 1,
  e: 1,
  b: 1,
  i: 1,
  c: 1,
  h: 1,
  j: 1,
  p: 1,
  f: 1,
  k: 1,
  d: 1,
  w: 1,
  t: 1,
  x: 1,
  u: 1,
  m: 1,
  n: 1,
  z: 1,
  y: 1,
  s: 1,
  r: 1,
  P: 1,
  a: 1
}));
/** @constructor */
function $c_sci_Vector6(_prefix1, len1, prefix2, len12, prefix3, len123, prefix4, len1234, prefix5, len12345, data6, suffix5, suffix4, suffix3, suffix2, _suffix1, _length0) {
  this.s = null;
  this.M = null;
  this.W = 0;
  this.d6 = 0;
  this.da = null;
  this.d7 = 0;
  this.db = null;
  this.d8 = 0;
  this.dc = null;
  this.d9 = 0;
  this.dd = null;
  this.e0 = 0;
  this.c7 = null;
  this.cb = null;
  this.ca = null;
  this.c9 = null;
  this.c8 = null;
  this.d6 = len1;
  this.da = prefix2;
  this.d7 = len12;
  this.db = prefix3;
  this.d8 = len123;
  this.dc = prefix4;
  this.d9 = len1234;
  this.dd = prefix5;
  this.e0 = len12345;
  this.c7 = data6;
  this.cb = suffix5;
  this.ca = suffix4;
  this.c9 = suffix3;
  this.c8 = suffix2;
  $ct_sci_BigVector__AO__AO__I__(this, _prefix1, _suffix1, _length0);
}
$p = $c_sci_Vector6.prototype = new $h_sci_BigVector();
$p.constructor = $c_sci_Vector6;
/** @constructor */
function $h_sci_Vector6() {
}
$h_sci_Vector6.prototype = $p;
$p.l = (function(index) {
  if (((index >= 0) && (index < this.W))) {
    var io = ((index - this.e0) | 0);
    if ((io >= 0)) {
      var i6 = ((io >>> 25) | 0);
      var i5 = (31 & ((io >>> 20) | 0));
      var i4 = (31 & ((io >>> 15) | 0));
      var i3 = (31 & ((io >>> 10) | 0));
      var i2 = (31 & ((io >>> 5) | 0));
      var i1 = (31 & io);
      return ((i6 < this.c7.a.length) ? this.c7.a[i6].a[i5].a[i4].a[i3].a[i2].a[i1] : ((i5 < this.cb.a.length) ? this.cb.a[i5].a[i4].a[i3].a[i2].a[i1] : ((i4 < this.ca.a.length) ? this.ca.a[i4].a[i3].a[i2].a[i1] : ((i3 < this.c9.a.length) ? this.c9.a[i3].a[i2].a[i1] : ((i2 < this.c8.a.length) ? this.c8.a[i2].a[i1] : this.M.a[i1])))));
    } else if ((index >= this.d9)) {
      var io$2 = ((index - this.d9) | 0);
      return this.dd.a[((io$2 >>> 20) | 0)].a[(31 & ((io$2 >>> 15) | 0))].a[(31 & ((io$2 >>> 10) | 0))].a[(31 & ((io$2 >>> 5) | 0))].a[(31 & io$2)];
    } else if ((index >= this.d8)) {
      var io$3 = ((index - this.d8) | 0);
      return this.dc.a[((io$3 >>> 15) | 0)].a[(31 & ((io$3 >>> 10) | 0))].a[(31 & ((io$3 >>> 5) | 0))].a[(31 & io$3)];
    } else if ((index >= this.d7)) {
      var io$4 = ((index - this.d7) | 0);
      return this.db.a[((io$4 >>> 10) | 0)].a[(31 & ((io$4 >>> 5) | 0))].a[(31 & io$4)];
    } else if ((index >= this.d6)) {
      var io$5 = ((index - this.d6) | 0);
      return this.da.a[((io$5 >>> 5) | 0)].a[(31 & io$5)];
    } else {
      return this.s.a[index];
    }
  } else {
    throw this.at(index);
  }
});
$p.b7 = (function() {
  return 11;
});
$p.b6 = (function(idx) {
  switch (idx) {
    case 0: {
      return this.s;
      break;
    }
    case 1: {
      return this.da;
      break;
    }
    case 2: {
      return this.db;
      break;
    }
    case 3: {
      return this.dc;
      break;
    }
    case 4: {
      return this.dd;
      break;
    }
    case 5: {
      return this.c7;
      break;
    }
    case 6: {
      return this.cb;
      break;
    }
    case 7: {
      return this.ca;
      break;
    }
    case 8: {
      return this.c9;
      break;
    }
    case 9: {
      return this.c8;
      break;
    }
    case 10: {
      return this.M;
      break;
    }
    default: {
      throw new $c_s_MatchError(idx);
    }
  }
});
$p.z = (function(v1) {
  var index = (v1 | 0);
  if (((index >= 0) && (index < this.W))) {
    var io = ((index - this.e0) | 0);
    if ((io >= 0)) {
      var i6 = ((io >>> 25) | 0);
      var i5 = (31 & ((io >>> 20) | 0));
      var i4 = (31 & ((io >>> 15) | 0));
      var i3 = (31 & ((io >>> 10) | 0));
      var i2 = (31 & ((io >>> 5) | 0));
      var i1 = (31 & io);
      return ((i6 < this.c7.a.length) ? this.c7.a[i6].a[i5].a[i4].a[i3].a[i2].a[i1] : ((i5 < this.cb.a.length) ? this.cb.a[i5].a[i4].a[i3].a[i2].a[i1] : ((i4 < this.ca.a.length) ? this.ca.a[i4].a[i3].a[i2].a[i1] : ((i3 < this.c9.a.length) ? this.c9.a[i3].a[i2].a[i1] : ((i2 < this.c8.a.length) ? this.c8.a[i2].a[i1] : this.M.a[i1])))));
    } else if ((index >= this.d9)) {
      var io$2 = ((index - this.d9) | 0);
      return this.dd.a[((io$2 >>> 20) | 0)].a[(31 & ((io$2 >>> 15) | 0))].a[(31 & ((io$2 >>> 10) | 0))].a[(31 & ((io$2 >>> 5) | 0))].a[(31 & io$2)];
    } else if ((index >= this.d8)) {
      var io$3 = ((index - this.d8) | 0);
      return this.dc.a[((io$3 >>> 15) | 0)].a[(31 & ((io$3 >>> 10) | 0))].a[(31 & ((io$3 >>> 5) | 0))].a[(31 & io$3)];
    } else if ((index >= this.d7)) {
      var io$4 = ((index - this.d7) | 0);
      return this.db.a[((io$4 >>> 10) | 0)].a[(31 & ((io$4 >>> 5) | 0))].a[(31 & io$4)];
    } else if ((index >= this.d6)) {
      var io$5 = ((index - this.d6) | 0);
      return this.da.a[((io$5 >>> 5) | 0)].a[(31 & io$5)];
    } else {
      return this.s.a[index];
    }
  } else {
    throw this.at(index);
  }
});
var $d_sci_Vector6 = new $TypeData().i($c_sci_Vector6, "scala.collection.immutable.Vector6", ({
  de: 1,
  U: 1,
  V: 1,
  R: 1,
  v: 1,
  q: 1,
  g: 1,
  e: 1,
  b: 1,
  i: 1,
  c: 1,
  h: 1,
  j: 1,
  p: 1,
  f: 1,
  k: 1,
  d: 1,
  w: 1,
  t: 1,
  x: 1,
  u: 1,
  m: 1,
  n: 1,
  z: 1,
  y: 1,
  s: 1,
  r: 1,
  P: 1,
  a: 1
}));
function $ct_scm_StringBuilder__jl_StringBuilder__($thiz, underlying) {
  $thiz.aB = underlying;
  return $thiz;
}
function $ct_scm_StringBuilder__($thiz) {
  $ct_scm_StringBuilder__jl_StringBuilder__($thiz, new $c_jl_StringBuilder());
  return $thiz;
}
/** @constructor */
function $c_scm_StringBuilder() {
  this.aB = null;
}
$p = $c_scm_StringBuilder.prototype = new $h_scm_AbstractSeq();
$p.constructor = $c_scm_StringBuilder;
/** @constructor */
function $h_scm_StringBuilder() {
}
$h_scm_StringBuilder.prototype = $p;
$p.aT = (function() {
  return "IndexedSeq";
});
$p.m = (function() {
  return $ct_sc_IndexedSeqView$IndexedSeqViewIterator__sc_IndexedSeqView__(new $c_sc_IndexedSeqView$IndexedSeqViewIterator(), new $c_sc_IndexedSeqView$Id(this));
});
$p.b4 = (function(len) {
  var x = this.aB.h();
  return ((x === len) ? 0 : ((x < len) ? (-1) : 1));
});
$p.ei = (function(size) {
});
$p.dj = (function(elems) {
  return $f_scm_Growable__addAll__sc_IterableOnce__scm_Growable(this, elems);
});
$p.h = (function() {
  return this.aB.h();
});
$p.E = (function() {
  return this.aB.h();
});
$p.hb = (function(x) {
  var this$1 = this.aB;
  var str = ("" + $cToS(x));
  this$1.F = (this$1.F + str);
  return this;
});
$p.A = (function() {
  return this.aB.F;
});
$p.P = (function() {
  return (this.aB.h() === 0);
});
$p.eg = (function() {
  return this.aB.F;
});
$p.dk = (function(elem) {
  return this.hb($uC(elem));
});
$p.z = (function(v1) {
  var i = (v1 | 0);
  return $bC(this.aB.gd(i));
});
$p.l = (function(i) {
  return $bC(this.aB.gd(i));
});
var $d_scm_StringBuilder = new $TypeData().i($c_scm_StringBuilder, "scala.collection.mutable.StringBuilder", ({
  dv: 1,
  a5: 1,
  q: 1,
  g: 1,
  e: 1,
  b: 1,
  i: 1,
  c: 1,
  h: 1,
  j: 1,
  p: 1,
  f: 1,
  k: 1,
  d: 1,
  aa: 1,
  a2: 1,
  ab: 1,
  a1: 1,
  N: 1,
  b6: 1,
  ad: 1,
  a7: 1,
  a6: 1,
  a8: 1,
  m: 1,
  n: 1,
  a9: 1,
  ag: 1,
  a: 1
}));
function $p_scm_ArrayBuffer__reduceToSize__I__V($thiz, n) {
  $thiz.aJ = ((1 + $thiz.aJ) | 0);
  $m_ju_Arrays$().i1($thiz.ai, n, $thiz.i, null);
  $thiz.i = n;
}
function $p_scm_ArrayBuffer__foldl__I__I__O__F2__O($thiz, start, end, z, op) {
  while (true) {
    if ((start === end)) {
      return z;
    } else {
      var temp$start = ((1 + start) | 0);
      var temp$z = op.cv(z, $thiz.ai.a[start]);
      start = temp$start;
      z = temp$z;
    }
  }
}
function $ct_scm_ArrayBuffer__AO__I__($thiz, initialElements, initialSize) {
  $thiz.aJ = 0;
  $thiz.ai = initialElements;
  $thiz.i = initialSize;
  return $thiz;
}
function $ct_scm_ArrayBuffer__($thiz) {
  $ct_scm_ArrayBuffer__AO__I__($thiz, new $ac_O(16), 0);
  return $thiz;
}
/** @constructor */
function $c_scm_ArrayBuffer() {
  this.aJ = 0;
  this.ai = null;
  this.i = 0;
}
$p = $c_scm_ArrayBuffer.prototype = new $h_scm_AbstractBuffer();
$p.constructor = $c_scm_ArrayBuffer;
/** @constructor */
function $h_scm_ArrayBuffer() {
}
$h_scm_ArrayBuffer.prototype = $p;
$p.m = (function() {
  return this.cz().m();
});
$p.b4 = (function(len) {
  var x = this.i;
  return ((x === len) ? 0 : ((x < len) ? (-1) : 1));
});
$p.E = (function() {
  return this.i;
});
$p.f6 = (function(n) {
  this.ai = $m_scm_ArrayBuffer$().gB(this.ai, this.i, n);
});
$p.l = (function(n) {
  var hi = ((1 + n) | 0);
  if ((n < 0)) {
    throw $m_scg_CommonErrors$().bm(n, (((-1) + this.i) | 0));
  }
  if ((hi > this.i)) {
    throw $m_scg_CommonErrors$().bm((((-1) + hi) | 0), (((-1) + this.i) | 0));
  }
  return this.ai.a[n];
});
$p.el = (function(index, elem) {
  var hi = ((1 + index) | 0);
  if ((index < 0)) {
    throw $m_scg_CommonErrors$().bm(index, (((-1) + this.i) | 0));
  }
  if ((hi > this.i)) {
    throw $m_scg_CommonErrors$().bm((((-1) + hi) | 0), (((-1) + this.i) | 0));
  }
  this.aJ = ((1 + this.aJ) | 0);
  this.ai.a[index] = elem;
});
$p.h = (function() {
  return this.i;
});
$p.cz = (function() {
  return new $c_scm_ArrayBufferView(this, new $c_sr_AbstractFunction0_$$Lambda$a02b774b97db8234e08c6a02dd06557c99779855((() => this.aJ)));
});
$p.aj = (function(elem) {
  this.aJ = ((1 + this.aJ) | 0);
  var newSize = ((1 + this.i) | 0);
  this.f6(newSize);
  this.i = newSize;
  this.el((((-1) + this.i) | 0), elem);
  return this;
});
$p.fX = (function(elems) {
  if ((elems instanceof $c_scm_ArrayBuffer)) {
    var elemsLength = elems.i;
    if ((elemsLength > 0)) {
      this.aJ = ((1 + this.aJ) | 0);
      this.f6(((this.i + elemsLength) | 0));
      $m_s_Array$().bl(elems.ai, 0, this.ai, this.i, elemsLength);
      this.i = ((this.i + elemsLength) | 0);
    }
  } else {
    $f_scm_Growable__addAll__sc_IterableOnce__scm_Growable(this, elems);
  }
  return this;
});
$p.ih = (function(index, elem) {
  if ((index < 0)) {
    throw $m_scg_CommonErrors$().bm(index, (((-1) + this.i) | 0));
  }
  if ((index > this.i)) {
    throw $m_scg_CommonErrors$().bm((((-1) + index) | 0), (((-1) + this.i) | 0));
  }
  this.aJ = ((1 + this.aJ) | 0);
  this.f6(((1 + this.i) | 0));
  $m_s_Array$().bl(this.ai, index, this.ai, ((1 + index) | 0), ((this.i - index) | 0));
  this.i = ((1 + this.i) | 0);
  this.el(index, elem);
});
$p.gy = (function(index, count) {
  if ((count > 0)) {
    var hi = ((index + count) | 0);
    if ((index < 0)) {
      throw $m_scg_CommonErrors$().bm(index, (((-1) + this.i) | 0));
    }
    if ((hi > this.i)) {
      throw $m_scg_CommonErrors$().bm((((-1) + hi) | 0), (((-1) + this.i) | 0));
    }
    $m_s_Array$().bl(this.ai, ((index + count) | 0), this.ai, index, ((this.i - ((index + count) | 0)) | 0));
    $p_scm_ArrayBuffer__reduceToSize__I__V(this, ((this.i - count) | 0));
  } else if ((count < 0)) {
    throw $ct_jl_IllegalArgumentException__T__(new $c_jl_IllegalArgumentException(), ("removing negative number of elements: " + count));
  }
});
$p.aT = (function() {
  return "ArrayBuffer";
});
$p.ac = (function(xs, start, len) {
  var srcLen = this.i;
  var destLen = $m_jl_reflect_Array$().X(xs);
  var x = ((len < srcLen) ? len : srcLen);
  var y = ((destLen - start) | 0);
  var x$1 = ((x < y) ? x : y);
  var copied = ((x$1 > 0) ? x$1 : 0);
  if ((copied > 0)) {
    $m_s_Array$().bl(this.ai, 0, xs, start, copied);
  }
  return copied;
});
$p.dp = (function(z, op) {
  return $p_scm_ArrayBuffer__foldl__I__I__O__F2__O(this, 0, this.i, z, op);
});
$p.fe = (function(op) {
  return ((this.i > 0) ? $p_scm_ArrayBuffer__foldl__I__I__O__F2__O(this, 1, this.i, this.ai.a[0], op) : $f_sc_IterableOnceOps__reduceLeft__F2__O(this, op));
});
$p.dj = (function(elems) {
  return this.fX(elems);
});
$p.dk = (function(elem) {
  return this.aj(elem);
});
$p.z = (function(v1) {
  return this.l((v1 | 0));
});
function $isArrayOf_scm_ArrayBuffer(obj, depth) {
  return (!(!(((obj && obj.$classData) && (obj.$classData.D === depth)) && obj.$classData.B.n.b0)));
}
var $d_scm_ArrayBuffer = new $TypeData().i($c_scm_ArrayBuffer, "scala.collection.mutable.ArrayBuffer", ({
  b0: 1,
  aZ: 1,
  a5: 1,
  q: 1,
  g: 1,
  e: 1,
  b: 1,
  i: 1,
  c: 1,
  h: 1,
  j: 1,
  p: 1,
  f: 1,
  k: 1,
  d: 1,
  aa: 1,
  a2: 1,
  ab: 1,
  a1: 1,
  N: 1,
  b3: 1,
  a7: 1,
  a6: 1,
  an: 1,
  b5: 1,
  a8: 1,
  m: 1,
  n: 1,
  a9: 1,
  s: 1,
  r: 1,
  P: 1,
  a: 1
}));
function $ct_sjs_js_WrappedArray__sjs_js_Array__($thiz, array) {
  $thiz.bk = array;
  return $thiz;
}
function $ct_sjs_js_WrappedArray__($thiz) {
  $ct_sjs_js_WrappedArray__sjs_js_Array__($thiz, []);
  return $thiz;
}
/** @constructor */
function $c_sjs_js_WrappedArray() {
  this.bk = null;
}
$p = $c_sjs_js_WrappedArray.prototype = new $h_scm_AbstractBuffer();
$p.constructor = $c_sjs_js_WrappedArray;
/** @constructor */
function $h_sjs_js_WrappedArray() {
}
$h_sjs_js_WrappedArray.prototype = $p;
$p.ei = (function(size) {
});
$p.aT = (function() {
  return "IndexedSeq";
});
$p.m = (function() {
  return $ct_sc_IndexedSeqView$IndexedSeqViewIterator__sc_IndexedSeqView__(new $c_sc_IndexedSeqView$IndexedSeqViewIterator(), new $c_sc_IndexedSeqView$Id(this));
});
$p.b4 = (function(len) {
  var x = (this.bk.length | 0);
  return ((x === len) ? 0 : ((x < len) ? (-1) : 1));
});
$p.l = (function(index) {
  return this.bk[index];
});
$p.h = (function() {
  return (this.bk.length | 0);
});
$p.E = (function() {
  return (this.bk.length | 0);
});
$p.gy = (function(n, count) {
  if ((count < 0)) {
    throw $ct_jl_IllegalArgumentException__(new $c_jl_IllegalArgumentException());
  }
  if (((n < 0) || ((count > 0) && (((n + count) | 0) > (this.bk.length | 0))))) {
    throw $ct_jl_IndexOutOfBoundsException__(new $c_jl_IndexOutOfBoundsException());
  }
  this.bk.splice(n, count);
});
$p.aS = (function() {
  return "WrappedArray";
});
$p.eg = (function() {
  return this;
});
$p.dk = (function(elem) {
  this.bk.push(elem);
  return this;
});
$p.z = (function(v1) {
  var index = (v1 | 0);
  return this.bk[index];
});
var $d_sjs_js_WrappedArray = new $TypeData().i($c_sjs_js_WrappedArray, "scala.scalajs.js.WrappedArray", ({
  ep: 1,
  aZ: 1,
  a5: 1,
  q: 1,
  g: 1,
  e: 1,
  b: 1,
  i: 1,
  c: 1,
  h: 1,
  j: 1,
  p: 1,
  f: 1,
  k: 1,
  d: 1,
  aa: 1,
  a2: 1,
  ab: 1,
  a1: 1,
  N: 1,
  b3: 1,
  a7: 1,
  a6: 1,
  an: 1,
  s: 1,
  r: 1,
  a8: 1,
  m: 1,
  n: 1,
  a9: 1,
  b5: 1,
  ad: 1,
  a: 1
}));
$L0 = new $c_RTLong(0, 0);
$d_J.z = $L0;
var $t_Llex1dx_Mode$__Tuned = null;
var $t_Llex1dx_Mode$__Sig5 = null;
var $t_Llex1dx_Mode$__Exact = null;
var $t_Llex1dx_Solver$__Wilber = null;
var $t_Llex1dx_Solver$__Ckmeans = null;
let $e_GradeQuantizer = $m_Lgrade_BrowserQuantizer$();
export { $e_GradeQuantizer as GradeQuantizer };
