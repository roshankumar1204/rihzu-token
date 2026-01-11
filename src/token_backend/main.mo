import Principal "mo:base/Principal";
import Text "mo:base/Text";
import HashMap "mo:base/HashMap";
import Nat "mo:base/Nat";
import Debug "mo:base/Debug";
import Iter "mo:base/Iter";
actor Token{


var owner : Principal = Principal.fromText("oesxu-xdkzr-s4ehq-oujdx-zk5q4-fcao4-7egkn-rx62e-iyxnz-g674q-5qe");
var totalSupply : Nat =10000000;
var symbol:Text = "rzu";

  private stable var  balanceEntries : [(Principal,Nat)]=[];

   private var balances = HashMap.HashMap<Principal ,Nat>(1, Principal.equal, Principal.hash);


public query func balanceOf(who:Principal): async Nat {

let balance:Nat = switch(balances.get(who)){
  case null 0;
  case (?result) result;
};

return balance;
};

public query func getSymbol():async Text{
  return symbol;
};
public shared(msg) func allotToken(): async Text{
Debug.print(debug_show(msg.caller));
  if(balances.get(msg.caller)== null){
    let amount = 1000;
  let result = await transferToken(msg.caller,amount);
  
  return result;
  }else{
    return "already claimed"
  }
  

};

public shared(msg) func transferToken(to:Principal , amt:Nat): async Text{
let balanceCaller = await balanceOf(msg.caller);
if(balanceCaller > amt  ){
   let newBalancefrom:Nat = balanceCaller - amt ;
   balances.put(msg.caller, newBalancefrom);

  let toBalance = await balanceOf(to);
  let newBalanceto:Nat = toBalance+amt;
  balances.put(to, newBalanceto);
  return "succes"
}else{
return "insufficent funds"
}

};

system func preupgrade(){
  balanceEntries:= Iter.toArray(balances.entries());
};
system func postupgrade(){
 balances:= HashMap.fromIter<Principal,Nat>(balanceEntries.vals(),1, Principal.equal, Principal.hash);
  if(balances.size() < 1){
    balances.put(owner,totalSupply);
  }

};



};
