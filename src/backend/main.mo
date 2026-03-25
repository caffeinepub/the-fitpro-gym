import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Time "mo:core/Time";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Int "mo:core/Int";

actor {
  type FreeTrial = {
    name : Text;
    phone : Text;
    age : ?Nat;
    program : Text;
    preferredDay : Text;
    preferredTime : Text;
    healthCondition : ?Text;
    timestamp : Time.Time;
  };

  module FreeTrial {
    public func compare(trial1 : FreeTrial, trial2 : FreeTrial) : Order.Order {
      Int.compare(trial2.timestamp, trial1.timestamp);
    };
  };

  let freeTrials = Map.empty<Text, FreeTrial>();

  public type FreeTrialInput = {
    name : Text;
    phone : Text;
    age : ?Nat;
    program : Text;
    preferredDay : Text;
    preferredTime : Text;
    healthCondition : ?Text;
  };

  func assertFreeTrialExists(name : Text) {
    if (not freeTrials.containsKey(name)) { Runtime.trap("Free Trial Submission does not exist!") };
  };

  public query func getFreeTrial(name : Text) : async FreeTrial {
    switch (freeTrials.get(name)) {
      case (null) { Runtime.trap("Free Trial Booking does not exist!") };
      case (?booking) { booking };
    };
  };

  public query ({ caller }) func getAllFreeTrials() : async [FreeTrial] {
    freeTrials.values().toArray().sort();
  };

  public shared ({ caller }) func createFreeTrial(input : FreeTrialInput) : async () {
    if (freeTrials.containsKey(input.name)) {
      Runtime.trap(
        "Free Trial with the name: " # input.name # " already exists!",
      );
    };
    let newFreeTrial : FreeTrial = {
      input with
      timestamp = Time.now();
    };
    freeTrials.add(input.name, newFreeTrial);
  };

  public shared ({ caller }) func deleteFreeTrial(name : Text) : async () {
    assertFreeTrialExists(name);
    freeTrials.remove(name);
  };

  public shared ({ caller }) func updateFreeTrial(input : FreeTrialInput) : async () {
    assertFreeTrialExists(input.name);
    let updatedFreeTrial : FreeTrial = {
      input with
      timestamp = Time.now();
    };
    freeTrials.add(input.name, updatedFreeTrial);
  };
};
